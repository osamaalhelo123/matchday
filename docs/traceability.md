# Traceability-Matrix – MatchDay

**Stand:** 07.12.2026  
**Status:** **Fachliche Traceability aus v0.1, Phase-2-Architektur und Phase-3-Entwurf; ab 03.12.2026 erste Code- und Unit-Test-Nachweise aus Phase 4 (Abschnitt 8).** Die TC-IDs in §2 und §3 sind die ursprünglichen Planungskennungen; seit 06.12.2026 steht der tatsächliche Teststatus je Testfall in Abschnitt 10.  
**Ablage:** `docs/traceability.md`

## 1. Zweck und Leseregel

Diese Matrix verbindet **Ziele → User Stories → Anforderungen → Use Cases → später Code und Tests**. Sie erfüllt zunächst die *fachliche Vor-Traceability*. Die Architekturentscheidungen aus Phase 2 sind in Abschnitt 5 verknüpft. Die bereits dokumentierten Phase-3-Entwurfsartefakte sind in Abschnitt 6 zugeordnet; tatsächlich implementierter Code und ausgeführte Tests werden später ergänzt. Die `TC-xx`-Kennungen unten sind **reservierte Vorschläge**, keine vorhandenen Testdateien oder Ergebnisse.

Die ursprünglichen Interviews `INT-01` bis `INT-03` bleiben unverändert; detaillierte Interview-/Quellenbezüge befinden sich in [`requirements/anforderungen.md`](requirements/anforderungen.md) und [`requirements/priorisierung.md`](requirements/priorisierung.md).

## 2. Funktionale Anforderungen

| Anforderung | Ziel | Story | Use Case(s) | Geplanter Test | Prüfgegenstand |
|---|---|---|---|---|---|
| REQ-01 | Z1 | US-01 | UC-01 | **TC-01 (geplant)** | Turnier anlegen, bei bestehendem Turnier Bestätigung bzw. Abbruch (D-02) |
| REQ-02 | Z1.1 | US-02 | UC-02 | **TC-02 (geplant)** | Teamnamen trimmen, Doppelname unabhängig von Groß-/Kleinschreibung (D-03) |
| REQ-03 | Z1.1 | US-02 | UC-02 | **TC-03 (geplant)** | Team vor Spielplan umbenennen; Namensregeln auch beim Umbenennen |
| REQ-04 | Z1.1 | US-02 | UC-02 | **TC-04 (geplant)** | Team vor Spielplan entfernen |
| REQ-05 | Z1.1 | US-03 | UC-03 / UC-11 | **TC-05 (geplant)** | 4 und 8 zulässig; 3 und 9 unzulässig |
| REQ-06 | Z1 / Z2.1 | US-03 | UC-03 | **TC-06 (geplant)** | 4→6 (3 Runden), 5→10 (5 Runden mit Freirunden), 8→28 (7 Runden); keine Doppelspiele je Runde |
| REQ-07 | Z2.1 | US-08 | UC-06 | **TC-07 (geplant)** | Spielplan nach Runden vollständig anzeigen (D-04) |
| REQ-08 | Z2.2 | US-04 | UC-04 / UC-08 / UC-10 | **TC-08 (geplant)** | 0:0 gültig; -1 / 1,5 / leer ungültig |
| REQ-09 | Z2.2 | US-05 | UC-05 / UC-08 / UC-09 | **TC-09 (geplant)** | 2:1 zu 1:1 korrigieren |
| REQ-10 | Z3.1 | US-06 | UC-09 | **TC-10 (geplant)** | 3/1/0; nicht gewertete Spiele zählen nicht |
| REQ-11 | Z3.1 | US-06 | UC-09 | **TC-11 (geplant)** | SP/S/U/N/T/GT/TD/PKT berechnen |
| REQ-12 | Z3.2 | US-07 | UC-06 / UC-09 | **TC-12 (geplant)** | Punkte/TD/Tore; `1,1,3`, alphabetische Reihenfolge in gemeinsamer Ranggruppe |
| REQ-13 | Z3 | US-06 / US-08 | UC-06 / UC-09 | **TC-13 (geplant)** | Tabelle nach Ergebnis sofort aktualisieren |
| REQ-14 | Z4.1 | US-09 | UC-07 | **TC-14 (geplant)** | Ein Turnier lokal, Neuladen, Ersetzen nur nach Bestätigung (D-02) |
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
| [`CR-01`](change-request.md) | 4–8 Teams, einfache Liga, Sperre nach Spielplan | REQ-05, REQ-06, REQ-15 | UC-02, UC-03, UC-11 | TC-05, TC-06, TC-15 | **Umgesetzt und geprüft** (Code: `konstanten.js`, `domaenen-validierung.js`, `spielplan-generator.js`, `turnier-service.js`, `turnier-ansicht.js`; Tests bestanden, siehe §10 und CR-01 §4) |

**Hinweis zur externen Änderung:** Laut der vom Projektverfasser gezeigten Mitteilung von Prof. Petersen vom 01.12.2026 wird keine zusätzliche externe Änderungsanforderung gestellt; der Umgang damit ist nicht Teil der Bewertung. `CR-01` bleibt als interne Dokumentation einer Umfangsentscheidung bestehen.

## 5. Architekturverknüpfungen aus Phase 2 (Stand 30.11.2026)

**Architekturfreigabe:** Die folgenden Entscheidungen wurden vom Projektverantwortlichen am 30.11.2026 nach eigener Prüfung als fachlicher Entwurfsstand bestätigt. Sie sind **noch nicht implementiert oder praktisch getestet**.

- **[ADR-01](architecture/adr/ADR-01-schichtenarchitektur.md):** Modularer Monolith mit Schichtenarchitektur (UI, Anwendungssteuerung, Domänenlogik, Speicheradapter).
- **[ADR-02](architecture/adr/ADR-02-lokale-speicherung.md):** Lokale Browser-Speicherung (`localStorage`) hinter einer Repository-Schnittstelle.
- **[ADR-03](architecture/adr/ADR-03-javascript-ohne-framework.md):** HTML, CSS und JavaScript mit ES-Modulen ohne verpflichtendes Framework.

Die übergeordneten Architekturartefakte sind [Architekturstil](architecture/architekturstil.md), [Komponenten/Schnittstellen](architecture/komponenten.md), [Qualitätsszenarien](architecture/qualitaetsszenarien.md), [Verteilung](architecture/verteilung.md) sowie die ausführliche [ADR↔NFR-Zuordnung](architecture/adr-nfr-mapping.md).

### 5.1 Funktionale Anforderungen → ADR und Architekturkomponenten

| Anforderung(en) | Architekturentscheidung(en) | Geplante verantwortliche Komponente(n) / Begründung |
|---|---|---|
| **REQ-01** Turnier anlegen | ADR-01, ADR-03 | UI + Anwendungssteuerung + Eingabevalidierung |
| **REQ-02–04** Teams anlegen, umbenennen, entfernen | ADR-01 | UI + Anwendungssteuerung / Domänenvalidierung |
| **REQ-05–06** Teamgrenzen und Ligaspielplan | ADR-01 | **SpielplanGenerator** und Domänenvalidierung unabhängig vom Browser |
| **REQ-07** Spielplan anzeigen | ADR-01, ADR-03 | UI liest den von der Anwendungssteuerung bereitgestellten Spielplan |
| **REQ-08–09** Endstand eingeben / korrigieren | ADR-01, ADR-02 | UI + Validierung + Anwendungssteuerung; Ergebnis über Repository speichern |
| **REQ-10–13** Punkte, Statistiken, Sortierung, Aktualisierung | ADR-01 | **TabellenRechner** als separat testbare Domänenlogik; UI zeigt berechnete Daten |
| **REQ-14** Turnierdaten erhalten | ADR-02 | **TurnierRepository / LocalStorageAdapter**, Laden und Speichern |
| **REQ-15** Teams nach Spielplan sperren | ADR-01 | Anwendungssteuerung / Domänenvalidierung erzwingt die Regel, nicht nur UI |
| **REQ-16** Keine Anmeldung | ADR-03 | Lokale Browseroberfläche ohne Login-Backend |
| **REQ-17** Offline-Nutzung | ADR-02, ADR-03 | Lokale Ressourcen und Datenspeicherung ohne externe Laufzeit-Dienste |

**Hinweis:** Diese Komponentennamen sind ein Architekturentwurf, **keine nachgewiesenen JavaScript-Dateien**. Die wirklichen Pfade werden in Phase 3/4 ergänzt.

### 5.2 Nichtfunktionale Anforderungen → ADR, Qualitätsszenario und Test-ID

| Anforderung | Architekturentscheidung(en) | Qualitätsszenario | Geplanter Test aus Abschnitt 3 | Stand |
|---|---|---|---|---|
| **NFR-01** Portabilität (Chrome/Edge) | ADR-01, ADR-03 | [QS-01](architecture/qualitaetsszenarien.md) | **TC-18**: Chrome / Edge, 4 Teams | Noch nicht ausgeführt |
| **NFR-02** Reaktionszeit | ADR-01, ADR-02 | [QS-02](architecture/qualitaetsszenarien.md) | **TC-19**: 8 Teams, 5 Änderungen, ≤ 2 s | Noch nicht ausgeführt |
| **NFR-03** Bedienbarkeit | ADR-01, ADR-03 | [QS-03](architecture/qualitaetsszenarien.md) | **TC-20**: 3 Endstände, je ≤ 60 s | Noch nicht ausgeführt |

Die früheren **NFR-04 bis NFR-07** sind seit dem Professorenfeedback **keine aktiven Qualitätsanforderungen** mehr. Datenerhalt und Offline-Nutzung sind weiterhin als **REQ-14 / REQ-17** nachvollziehbar.

### 5.3 Was für die vollständige Traceability noch fehlt

| Nachweis | Stand / nächster Schritt |
|---|---|
| Architekturentscheidungen und Komponentendiagramm | **Dokumentiert und fachlich bestätigt**; siehe Links oben |
| Detailentwurf (Klassen, Datenmodell, Abläufe) | **Dokumentiert (Phase 3)**: siehe Abschnitt 6; noch nicht implementiert oder getestet |
| Implementierung / JavaScript-Module unter `src/` | **Begonnen** (Phase 4): reale Dateipfade in Abschnitt 8 |
| Unit-, Integrations-, Akzeptanztests unter `tests/` | **Erste Unit-Tests vorhanden** (Abschnitt 8); vollständige Abbildung der TC-IDs auf Tests in Phase 5 |
| Release-Tags | `v0.1` (Commit `e538f39`) und `v0.2` (Commit `d3baaa5`) erstellt; `v0.3` nach Phase 4 |

## 6. Detailentwurf und fachliche Entscheidungen (Phase 3, 01.–02.12.2026)

**Verbindliche Entscheidungen:** `D-01` Wettbewerbsgleichstand (`1,1,3`) mit alphabetischer Anzeige, `D-02` genau ein gespeichertes Turnier und Bestätigung vor Ersatz, `D-03` Teamnamen trimmen und case-insensitive prüfen, `D-04` organisatorische Spielrunden. Die Entscheidungen wurden vom Projektverfasser am 01.12.2026 bestätigt und sind keine zusätzlichen Interviewergebnisse. **Ergänzt am 03.12.2026:** `D-05` höchstens 8 Mannschaften, die neunte wird bereits beim Hinzufügen abgelehnt (präzisiert `REQ-02`, `REQ-05`).

| Anforderung / Entscheidung | Entwurfsnachweis | Zugehörige Akzeptanzkriterien / geplante Tests | Stand |
|---|---|---|---|
| `REQ-01`, `REQ-14`; **D-02** | [Klassendiagramm](design/klassendiagramm.md) (TurnierService, TurnierRepository); [Datenmodell](design/datenmodell.md) (ein JSON-Turnier); [UI-Entwurf](design/ui-entwurf.md) (Ersetzen-Dialog) | AK-01-04, AK-09-05; **TC-01, TC-14 (geplant)** | Entworfen, nicht implementiert |
| `REQ-02`, `REQ-03`; **D-03** | [Klassendiagramm](design/klassendiagramm.md) (DomaenenValidierung); [UI-Entwurf](design/ui-entwurf.md) | AK-02-01, AK-02-02; **TC-02, TC-03 (geplant)** | Entworfen, nicht implementiert |
| `REQ-05`, `REQ-06`, `REQ-07`; **D-04** | [Klassendiagramm](design/klassendiagramm.md) (SpielplanGenerator); [Spielplan-Ablauf](design/ablauf-spielplan.md); [Datenmodell](design/datenmodell.md) (`runde`); [UI-Entwurf](design/ui-entwurf.md) | AK-03-03, AK-03-05, AK-08-01; **TC-05, TC-06, TC-07 (geplant)** | Entworfen, nicht implementiert |
| `REQ-08`, `REQ-09` | [Ergebnis-Ablauf](design/ablauf-ergebnis-eintragen.md); [Datenmodell](design/datenmodell.md) | AK-04-01 bis AK-04-03, AK-05-01 bis AK-05-03; **TC-08, TC-09 (geplant)** | Entworfen, nicht implementiert |
| `REQ-10`–`REQ-13`; **D-01** | [Klassendiagramm](design/klassendiagramm.md) (TabellenRechner); [Datenmodell](design/datenmodell.md) (Tabelle nicht separat gespeichert); [UI-Entwurf](design/ui-entwurf.md) | AK-07-03, AK-07-04; **TC-10 bis TC-13 (geplant)** | Entworfen, nicht implementiert |
| `REQ-15`, `REQ-16`, `REQ-17` | [Klassendiagramm](design/klassendiagramm.md) (Status/Sperre); [UI-Entwurf](design/ui-entwurf.md); [Startweg](design/startweg.md) | AK-02-04, AK-08-03, AK-09-04; **TC-15 bis TC-17 (geplant)** | Entworfen, nicht implementiert |
| `NFR-01`–`NFR-03` | [UI-Entwurf](design/ui-entwurf.md); [Coding-Standard](coding-standard.md); [Startweg](design/startweg.md) | **TC-18 bis TC-20 (geplant)** | Entworfen, nicht nachgewiesen |

**Bisheriger Reviewstatus:** Die vorliegenden Dokumente wurden auf gemeinsame Begriffe, IDs und fachliche Regeln abgeglichen. Der endgültige Review auf dem aktuellen GitHub-Branch einschließlich Linkprüfung, anschließender Programmierung und Testdurchführung steht noch aus. Die ursprünglich reservierten Test-IDs wurden nicht umnummeriert.

## 7. Prüfregeln und Status

- **Vollständigkeit:** Alle **17 aktiven REQ-IDs** und alle **3 aktiven NFR-IDs** sind in den Tabellen enthalten. Die früheren NFR-04 bis NFR-07 sind nach fachlicher Korrektur nicht mehr aktiv; RB-04 entfiel zugunsten von REQ-15.
- **Verlinkung:** Vor `v0.2` die identischen IDs in `requirements/user-stories.md`, `requirements/priorisierung.md` und `requirements/use-cases.md` auf dem aktuellen Branch kontrollieren. Die Texte in `anforderungen.md` und `user-stories.md` wurden für D-01 bis D-04 präzisiert; Interviewzahlen nicht geändert.
- **Tests:** Alle TC-IDs sind **Planungskennungen** für die vollständigen Tests. Tatsächlich ausgeführte Unit-Tests für Teilaspekte stehen mit Datum und Umgebung in Abschnitt 8; darüber hinaus wird kein Testbestehen behauptet.
- **Änderungen:** Neue Anforderungen erhalten eine neue ID und müssen über Ziel, Entwurf, Code und Test fortgeschrieben werden; IDs werden nicht stillschweigend umgedeutet.

**Freigabe Phase 2:** Die ADR-Inhalte wurden vom Projektverantwortlichen geprüft und bestätigt. **Phase 3:** Die Entwurfsdokumente liegen vor; der abschließende Pull-Request-Review steht noch aus. Umsetzung und Testnachweise bleiben ausdrücklich offen.

## 8. Code- und Testnachweise (Phase 4, fortlaufend ab 03.12.2026)

**Leseregel:** „Domänenanteil“ heißt: Die fachliche Regel ist im Code umgesetzt und per Unit-Test geprüft. Der vollständige Testfall (z. B. über Oberfläche und Speicherung) folgt mit späteren Issues. Die Spalte „Ergebnis“ nennt nur tatsächlich ausgeführte Läufe.

| Anforderung / Regel | Code | Unit-Test | Abgedeckter Anteil | Ergebnis |
|---|---|---|---|---|
| Startweg §4, ADR-03 (#23) | `package.json`, `vite.config.js`, `src/index.html` | `tests/unit/projekt-konfiguration.test.js` | Feste lokale Adresse, Start aus `src/`, keine externen Ressourcen | Bestanden: Claude (03.12.) und Projektverantwortlicher unter Windows (03.12.) |
| REQ-01 | `src/domain/domaenen-validierung.js` (`pruefeTurniername`), `src/domain/fachobjekte.js` (`erstelleTurnier`) | `domaenen-validierung.test.js`, `fachobjekte.test.js` | Name nicht leer, Rand-Leerzeichen entfernt. Ersetzen mit Bestätigung (TC-01) folgt mit #49 | Bestanden: Claude und Projektverantwortlicher unter Windows (03.12.) |
| REQ-02, D-03 | `pruefeTeamname`, `bereinigeTeamname`, `erstelleMannschaft` | `domaenen-validierung.test.js`, `fachobjekte.test.js` | Domänenanteil von **TC-02** | Bestanden: Claude und Projektverantwortlicher unter Windows (03.12.) |
| REQ-03 | `pruefeTeamname` mit `ausnahmeTeamId` | `domaenen-validierung.test.js` | Domänenanteil von **TC-03** | Bestanden: Claude und Projektverantwortlicher unter Windows (03.12.) |
| REQ-05 | `pruefeTeamanzahl`, Konstanten in `src/domain/konstanten.js` | `domaenen-validierung.test.js` | Domänenanteil von **TC-05** (4/8 zulässig, 3/9 abgewiesen) | Bestanden: Claude und Projektverantwortlicher unter Windows (03.12.) |
| REQ-02, REQ-05; **D-05** | `pruefePlatzFuerMannschaft`, Aufruf in `erstelleMannschaft` | `domaenen-validierung.test.js`, `fachobjekte.test.js` | 0 bis 3 Mannschaften in der Vorbereitung erlaubt, achte erlaubt, neunte beim Hinzufügen abgelehnt | Bestanden: Claude (03.12., TL-10) und Projektverantwortlicher unter Windows (03.12., TL-12) |
| REQ-05, REQ-06, REQ-07; **D-04** | `src/domain/spielplan-generator.js` (`generieren`, `pruefeSpielplan`) | `spielplan-generator.test.js` | Domänenanteil von **TC-06** (4 → 3 Runden/6 Spiele, 5 → 5/10 mit Freilos, 8 → 7/28; jede Paarung genau einmal; niemand doppelt je Runde) und Generator-Anteil von **TC-05** (3/9 abgelehnt). Rundennummern als Grundlage für **TC-07**; die Anzeige folgt mit #29 | Bestanden: Claude (03.12., TL-11) und Projektverantwortlicher unter Windows (03.12., TL-12) |
| REQ-08 | `pruefeEndstand`, `setzeEndstand` | `domaenen-validierung.test.js`, `fachobjekte.test.js` | Domänenanteil von **TC-08** (0:0 gültig; -1, 1,5, leer abgewiesen) | Bestanden: Claude und Projektverantwortlicher unter Windows (03.12.) |
| REQ-09 | `setzeEndstand`; `berechnen` in `src/domain/tabellen-rechner.js` | `fachobjekte.test.js`, `tabellen-rechner.test.js` | Domänenanteil von **TC-09**: Endstand 2:1 → 1:1 ersetzbar und Tabelle vollständig neu berechnet (#26). Speichern über den Service folgt mit #49 | `setzeEndstand`: bestanden bei Claude und Projektverantwortlichem (03.12.); Tabellen-Neuberechnung: bestanden bei Claude (TL-13) und Projektverantwortlichem unter Windows (TL-14), 03.12. |
| REQ-10 | `berechnen` (Punkte 3/1/0, Konstanten in `konstanten.js`) | `tabellen-rechner.test.js` | Domänenanteil von **TC-10**: 2:1 → 3/0, 1:1 → 1/1, 0:0 gewertet, ungewertete Spiele zählen nicht | Bestanden: Claude (03.12., TL-13) und Projektverantwortlicher unter Windows (03.12., TL-14) |
| REQ-11 | `berechnen` | `tabellen-rechner.test.js` | Domänenanteil von **TC-11**: SP, S, U, N, T, GT, TD, PKT inkl. Beispiel aus REQ-11; Summenprüfung mit 8 Teams | Bestanden: Claude (03.12., TL-13) und Projektverantwortlicher unter Windows (03.12., TL-14) |
| REQ-12; **D-01** | `berechnen` (Sortierung, Wettbewerbsrang, deutsche alphabetische Anzeige) | `tabellen-rechner.test.js` | Domänenanteil von **TC-12**: Punkte → TD → Tore; Ränge `1, 1, 3` und `1, 2, 2, 2, 5`; alphabetisch nur innerhalb des Gleichstands | Bestanden: Claude (03.12., TL-13) und Projektverantwortlicher unter Windows (03.12., TL-14) |
| REQ-13 | `berechnen` (bei jedem Aufruf neu, nicht gespeichert) | `tabellen-rechner.test.js` | Domänenanteil von **TC-13**: neues Ergebnis sofort in Punkten, Toren und Rang. Anzeige folgt mit #30 | Bestanden: Claude (03.12., TL-13) und Projektverantwortlicher unter Windows (03.12., TL-14) |
| NFR-02 | `berechnen` | `tabellen-rechner.test.js` | Domänenanteil von **TC-19**: 8 Teams, 28 Ergebnisse, 5 Änderungen mit Neuberechnung unter 2 s (nur Berechnung; der Browser-Test mit Oberfläche folgt in Phase 5) | Bestanden: Claude (03.12., TL-13) und Projektverantwortlicher unter Windows (03.12., TL-14) |
| REQ-14; ADR-02; D-02 | `src/storage/local-storage-adapter.js` (`laden`, `speichern`), `turnier-struktur.js`, `turnier-repository.js`, `speicher-fehler.js` | `local-storage-adapter.test.js`, `tests/integration/speicherung.test.js` | Speicher-Anteil von **TC-14**: speichern und nach „Neuladen“ vollständig wiederherstellen; genau ein Schlüssel, neues Speichern ersetzt; fehlender Eintrag → `null`; beschädigte Daten → Fehlermeldung ohne Überschreiben; Schreibfehler → kein falscher Erfolg. Ersetzen nur nach Bestätigung (TC-01) folgt mit #49 | Bestanden: Claude (03.12., TL-15); echter Browser-Speicher in Chromium (TL-16); Projektverantwortlicher unter Windows inkl. Browserprobe (TL-17) |
| REQ-15 | `pruefeTeamAenderung` | `domaenen-validierung.test.js` | Domänenanteil von **TC-15** | Bestanden: Claude und Projektverantwortlicher unter Windows (03.12.) |
| Datenmodell §3/§4 | `src/domain/fachobjekte.js` (Turnier, Mannschaft, Spiel) | `fachobjekte.test.js` | Struktur und JSON-Hin- und Rückumwandlung | Bestanden: Claude und Projektverantwortlicher unter Windows (03.12.) |

| REQ-01 bis REQ-09, REQ-13 bis REQ-15; **D-02**, **D-05** | `src/app/turnier-service.js` (TurnierService, #49) | `tests/unit/turnier-service.test.js` | **Service-Anteil** von TC-01 (Ersetzen nur mit Bestätigung, Abbruch/Speicherfehler lässt altes Turnier), TC-02 bis TC-05, TC-09, TC-13, TC-14 (Speicherfehler → kein falscher Erfolg), TC-15 (Sperre); fachliche Prüfung geladener Daten | Bestanden: Claude (06.12., TL-18); Projektverantwortlicher unter Windows (06.12., TL-20) |
| REQ-01 bis REQ-16 (Bedienung) | `src/main.js`, `src/ui/turnier-ansicht.js` (#28), `src/ui/spielplan-ansicht.js` (#29), `src/ui/tabellen-ansicht.js` (#30), `src/ui/dom.js`, `src/ui/eingabe.js` | `tests/unit/eingabe.test.js`; Browserablauf TL-19 | Oberfläche: Turnier anlegen/ersetzen, Mannschaften, Spielplan nach Runden, Ergebnisse, Tabelle; Teile von TC-01 bis TC-15 über die Oberfläche (TL-19). Systematische System- und Akzeptanztests (TC-16 bis TC-20) folgen in Phase 5 | Unit-Tests bestanden: Claude (06.12., TL-18) und Projektverantwortlicher (TL-20); Browserablauf: Claude in Chromium (TL-19), Projektverantwortlicher manuell unter Windows (TL-20) |

**Testläufe:** Alle Läufe mit Datum, Umgebung und Commit stehen im [Testprotokoll](testing/testprotokoll.md). Stand #24 (`8e2fdd0`): 54 von 54 Tests bestanden bei Claude (TL-06) und beim Projektverantwortlichen unter Windows (TL-08); `npm run lint` ohne Fehler (TL-09). Stand D-05 und #25: 86 von 86 Tests bei Claude (TL-11, `341c41c`) und beim Projektverantwortlichen unter Windows (TL-12, `5b3c727`); `npm run lint` ohne Fehler. Stand #26: 114 von 114 Tests bei Claude (TL-13, `abc0245`) und beim Projektverantwortlichen unter Windows (TL-14, `38d9dc5`), `npm run lint` ohne Fehler; zusätzlich manuelle Tabellenausgabe mit dem erwarteten Rang `1, 2, 2, 4`. Stand #27: 157 von 157 Tests bei Claude (TL-15) und beim Projektverantwortlichen unter Windows (TL-17, `1529c0f`), Lint ohne Fehler; Browserprobe mit echtem Speicher bei Claude (TL-16) und beim Projektverantwortlichen (TL-17). Stand #49 und Oberfläche (`7cf802c`): 191 von 191 Tests bei Claude (TL-18) und kompletter Browserablauf in Chromium bei 1366 × 768 (TL-19); manueller Gesamtablauf und 191 von 191 Tests beim Projektverantwortlichen unter Windows (TL-20, `d81a82f`), Lint fehlerfrei.

## 9. Code-Traceability: Anforderung → Code → Test (Stand 06.12.2026, Issue #31)

| Anforderung | Oberfläche (`src/ui/`) | Anwendungssteuerung (`src/app/`) | Domäne / Speicher | Automatisierte Tests |
|---|---|---|---|---|
| REQ-01 Turnier anlegen (mit US-01, D-02) | `turnier-ansicht.js` (Formular, Ersetzen-Dialog) | `turnierAnlegen` | `fachobjekte.js` `erstelleTurnier`, `domaenen-validierung.js` `pruefeTurniername` | `turnier-service.test.js`, `fachobjekte.test.js`, `domaenen-validierung.test.js` |
| REQ-02 bis REQ-04 Mannschaften (D-03, D-05) | `turnier-ansicht.js` | `teamHinzufuegen`, `teamUmbenennen`, `teamEntfernen` | `erstelleMannschaft`, `pruefeTeamname`, `pruefePlatzFuerMannschaft` | `turnier-service.test.js`, `domaenen-validierung.test.js`, `fachobjekte.test.js` |
| REQ-05 bis REQ-07 Spielplan (D-04) | `turnier-ansicht.js` (Knopf), `spielplan-ansicht.js` (Runden) | `spielplanErzeugen` | `spielplan-generator.js` `generieren`, `pruefeSpielplan`; `pruefeTeamanzahl` | `spielplan-generator.test.js`, `turnier-service.test.js` |
| REQ-08, REQ-09 Ergebnisse | `spielplan-ansicht.js`, `eingabe.js` | `ergebnisSetzen` | `setzeEndstand`, `pruefeEndstand` | `eingabe.test.js`, `fachobjekte.test.js`, `turnier-service.test.js` |
| REQ-10 bis REQ-13 Tabelle (D-01) | `tabellen-ansicht.js` | `zustandLesen` (berechnet die Tabelle) | `tabellen-rechner.js` `berechnen` | `tabellen-rechner.test.js`, `turnier-service.test.js` |
| REQ-14 Datenerhalt | – (Startmodul `main.js`) | Konstruktor lädt, `#uebernehmen` speichert | `src/storage/local-storage-adapter.js`, `turnier-struktur.js` | `local-storage-adapter.test.js`, `tests/integration/speicherung.test.js`, `turnier-service.test.js` |
| REQ-15 Teamsperre | `turnier-ansicht.js` (Hinweis, keine Knöpfe) | Aufruf von `pruefeTeamAenderung` | `domaenen-validierung.js` | `turnier-service.test.js`, `domaenen-validierung.test.js` |
| REQ-16 ohne Login, REQ-17 offline | `index.html` ohne Anmeldung, keine externen Dateien | – | `localStorage`, keine Netzwerkzugriffe | `projekt-konfiguration.test.js` (keine externen Dateien); Browserablauf TL-19 ohne externe Anfragen |

Die Zuordnung der Komponenten zu Dateien steht zusätzlich in [`architecture/komponenten.md`](architecture/komponenten.md) §2 und in [`design/klassendiagramm.md`](design/klassendiagramm.md) §7.

Seit Phase 5 kommen der Integrationstest `tests/integration/turnier-ablauf.test.js` (Service, Domäne und Speicher zusammen) und der Browser-Systemtest `tests/system/browser-systemtest.mjs` (Bedienung über die Oberfläche) hinzu; die Zuordnung je Testfall steht in Abschnitt 10.

## 10. Teststatus je Testfall (Stand 07.12.2026, Phase 5, Issues #32 bis #36)

**Leseregel:** Die erwarteten Ergebnisse stehen im [Testkonzept](testing/testkonzept.md) §6, die Läufe im [Testprotokoll](testing/testprotokoll.md). „BST“ = automatisierter Browser-Systemtest. Die Spalte U-W nennt nur, was der Projektverantwortliche beim manuellen Gesamtablauf TL-20 (06.12., Stand `d81a82f`) und bei TL-27 bis TL-29 sowie TL-32 (07.12.) **ausdrücklich** gemeldet hat. Unit- und Integrationstests liefen in U-W am 07.12. auf dem Stand `30061ff` mit 199 von 199 bestanden, ESLint fehlerfrei (TL-26). Der BST lief nur in U-C. Welche Akzeptanzkriterien damit erfüllt sind, steht in [`testing/akzeptanztests.md`](testing/akzeptanztests.md).

| TC | Anforderung | Unit | Integration | System (BST) | U-C (Claude) | U-W (TL-20, manuell) | Status |
|---|---|---|---|---|---|---|---|
| TC-01 | REQ-01, D-02 | `turnier-service.test.js` u. a. | `turnier-ablauf.test.js` | TC-01 | bestanden (TL-22, TL-24) | Turnier angelegt | **bestanden** |
| TC-02 | REQ-02, D-03 | `domaenen-validierung.test.js`, `turnier-service.test.js` | `turnier-ablauf.test.js` | TC-02 | bestanden (TL-22, TL-24) | Duplikat ohne Beachtung der Groß-/Kleinschreibung abgelehnt | **bestanden** |
| TC-03 | REQ-03 | `domaenen-validierung.test.js`, `turnier-service.test.js` | – | TC-03 | bestanden (TL-24) | – | **bestanden** |
| TC-04 | REQ-04 | `turnier-service.test.js` | – | TC-04 | bestanden (TL-24) | – | **bestanden** |
| TC-05 | REQ-05, D-05 | `domaenen-validierung.test.js`, `spielplan-generator.test.js`, `turnier-service.test.js` | – | TC-05 | bestanden (TL-24) | – | **bestanden** |
| TC-06 | REQ-06, D-04 | `spielplan-generator.test.js` | `turnier-ablauf.test.js` (5 Teams) | TC-06 | bestanden (TL-22, TL-24) | 5 Runden mit 10 Spielen | **bestanden** |
| TC-07 | REQ-07 | – | – | TC-07 | bestanden (TL-24) | – | **bestanden** |
| TC-08 | REQ-08, UC-10 | `domaenen-validierung.test.js`, `eingabe.test.js`, `turnier-service.test.js` | – | TC-08 | erst fehlgeschlagen (TL-23, **F-01**), nach Korrektur bestanden (TL-24) | gültige Ergebnisse gespeichert (TL-20); `-1` und `1,5` mit Meldung am Spiel abgelehnt (TL-27) | **bestanden** (nach F-01) |
| TC-09 | REQ-09 | `fachobjekte.test.js`, `tabellen-rechner.test.js`, `turnier-service.test.js` | `turnier-ablauf.test.js` | TC-09 | bestanden (TL-22, TL-24) | Ergebnisse korrigiert | **bestanden** |
| TC-10 | REQ-10 | `tabellen-rechner.test.js` | `turnier-ablauf.test.js` | TC-10/11/12 | bestanden (TL-22, TL-24) | Punkte korrekt | **bestanden** |
| TC-11 | REQ-11 | `tabellen-rechner.test.js` | `turnier-ablauf.test.js` | TC-10/11/12 | bestanden (TL-22, TL-24) | S, U, N, Tore, TD korrekt | **bestanden** |
| TC-12 | REQ-12, D-01 | `tabellen-rechner.test.js` | `turnier-ablauf.test.js` | TC-10/11/12, TC-12 | bestanden (TL-22, TL-24) | Punktgleichstand über die TD aufgelöst | **bestanden** |
| TC-13 | REQ-13 | `tabellen-rechner.test.js`, `turnier-service.test.js` | – | TC-13 | bestanden (TL-24) | – | **bestanden** |
| TC-14 | REQ-14, D-02 | `local-storage-adapter.test.js`, `turnier-service.test.js` | `speicherung.test.js`, `turnier-ablauf.test.js` | TC-14 | bestanden (TL-22, TL-24) | alle 10 Ergebnisse nach F5 vorhanden | **bestanden** |
| TC-15 | REQ-15 | `domaenen-validierung.test.js`, `turnier-service.test.js` | `turnier-ablauf.test.js` | TC-15 | bestanden (TL-22, TL-24) | – | **bestanden** |
| TC-16 | REQ-16 | – | – | TC-16 | bestanden (TL-24) | Navigation geprüft | **bestanden** |
| TC-17 | REQ-17 | `projekt-konfiguration.test.js` | `turnier-ablauf.test.js` (ein Schlüssel, lokal) | TC-17, „Gesamt“ | bestanden (TL-22, TL-24) | – | **bestanden** |
| TC-18 | NFR-01 | – | – | TC-18 (nur Chromium) | Chromium unter Linux bei 1366 × 768 bestanden (TL-24) | Windows 11, Edge 158.0.4370.61 bei 1366 × 768 mit 5 statt 4 Mannschaften (A-01) und Chrome 158.0.8127.108: Umbenennen/Entfernen, Navigation, Ergebnisse, Tabelle, Neuladen erfolgreich (TL-28, TL-32) | **teilweise:** nicht belegt sind die Fenstergröße 1366 × 768 in Chrome und 100 % Zoom in beiden Browsern |
| TC-19 | NFR-02 | `tabellen-rechner.test.js` (Berechnung) | – | TC-19 | bestanden, Maximum 3 ms bei 28 Ergebnissen (TL-24) | – | **bestanden** |
| TC-20 | NFR-03 | – | – | – | – | Testperson ohne MatchDay-Erfahrung: 29 s, 19 s, 16 s (TL-29) | **bestanden** (3 von 3 ≤ 60 s); Einweisungsdauer nicht separat gemessen, Vorbedingung ≤ 5 min daher nicht belegt |

**Gegenproben:** Service G-47 bis G-59 (TL-21) und Oberfläche G-60 bis G-71 (TL-25); jeder eingebaute Fehler wurde erkannt. Domäne und Speicher: G-01 bis G-46 aus Phase 4.
