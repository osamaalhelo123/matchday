# Traceability-Matrix – MatchDay

**Stand:** 09.12.2026  
**Status:** **Abgeschlossen (Phase 7, Issue #42).** Jede aktive Anforderung ist von ihrer Quelle über Architektur, Entwurf und Code bis zum ausgeführten Test verfolgbar.  
**Ablage:** `docs/03_traceability.md`

## 1. Zweck und Leseregeln

Die Matrix verbindet **Ziel → User Story → Anforderung → Use Case → Architektur (ADR, Komponente) → Entwurf → Code → Testfall → Ergebnis**.

- **IDs:** Ziele `Z…`, Stories `US-xx` mit Akzeptanzkriterien `AK-xx-yy`, Anforderungen `REQ-01` bis `REQ-17` und `NFR-01` bis `NFR-03`, Use Cases `UC-xx`, Architekturentscheidungen `ADR-01` bis `ADR-03`, Detailentscheidungen `D-01` bis `D-05`, Testfälle `TC-01` bis `TC-20`, Änderungsanforderung `CR-01`. IDs werden nie neu vergeben.
- **Quellen:** [Anforderungen](requirements/05_anforderungen.md), [User Stories](requirements/04_user-stories.md), [Use Cases](requirements/06_use-cases.md), [Qualitätsanforderungen](requirements/07_nichtfunktional.md); Interviewbezüge stehen in den Anforderungen und der [Priorisierung](requirements/09_priorisierung.md). Die Interviews `INT-01` bis `INT-03` bleiben unverändert.
- **Ergebnisse:** Jeder Testlauf steht mit Datum, Umgebung und Commit im [Testprotokoll](testing/02_testprotokoll.md). **U-C** = Claude, **U-W** = Projektverantwortlicher unter Windows. „BST“ = automatisierter Browser-Systemtest `tests/system/browser-systemtest.mjs`.
- **Frühere Fassungen** dieser Matrix mit dem schrittweisen Planungs- und Umsetzungsstand liegen in der Git-Historie (Tags `v0.1` bis `v0.3`).

## 2. Anforderung → Quelle und Testfall

| Anforderung | Ziel | Story / AK | Use Case(s) | Testfall | Ergebnis |
|---|---|---|---|---|---|
| REQ-01 Turnier anlegen | Z1 | US-01 / AK-01-01 bis -04 | UC-01 | TC-01 | bestanden |
| REQ-02 Mannschaft anlegen | Z1.1 | US-02 / AK-02-01 | UC-02 | TC-02 | bestanden |
| REQ-03 Mannschaft umbenennen | Z1.1 | US-02 / AK-02-02 | UC-02 | TC-03 | bestanden |
| REQ-04 Mannschaft entfernen | Z1.1 | US-02 / AK-02-03 | UC-02 | TC-04 | bestanden |
| REQ-05 4 bis 8 Mannschaften | Z1.1 | US-03 / AK-03-04 | UC-03, UC-11 | TC-05 | bestanden |
| REQ-06 Ligaspielplan | Z1, Z2.1 | US-03 / AK-03-01 bis -03, -05 | UC-03 | TC-06 | bestanden |
| REQ-07 Spielplan nach Runden anzeigen | Z2.1 | US-08 / AK-08-01 | UC-06 | TC-07 | bestanden |
| REQ-08 Endstand eintragen | Z2.2 | US-04 / AK-04-01 bis -03 | UC-04, UC-08, UC-10 | TC-08 | bestanden (nach F-01) |
| REQ-09 Endstand korrigieren | Z2.2 | US-05 / AK-05-01 bis -03 | UC-05, UC-08, UC-09 | TC-09 | bestanden |
| REQ-10 Punkte 3/1/0 | Z3.1 | US-06 / AK-06-01, -03 | UC-09 | TC-10 | bestanden |
| REQ-11 Tabellenwerte | Z3.1 | US-06 / AK-06-02 | UC-09 | TC-11 | bestanden |
| REQ-12 Rangfolge | Z3.2 | US-07 / AK-07-01 bis -04 | UC-06, UC-09 | TC-12 | bestanden |
| REQ-13 sofortige Aktualisierung | Z3 | US-06, US-08 / AK-08-02 | UC-06, UC-09 | TC-13 | bestanden |
| REQ-14 Daten bleiben erhalten | Z4.1 | US-09 / AK-09-01 bis -03, -05 | UC-07 | TC-14 | bestanden |
| REQ-15 Teamsperre nach Spielplan | Z1.2 | US-02 / AK-02-04 | UC-02, UC-03 | TC-15 | bestanden |
| REQ-16 ohne Anmeldung | Z4 | US-08 / AK-08-03 | UC-06 | TC-16 | bestanden |
| REQ-17 offline nutzbar | Z4 | US-09 / AK-09-04 | UC-07 | TC-17 | bestanden |
| NFR-01 Portabilität | Z4.2 | – (QS-01) | UC-01 bis UC-07 | TC-18 | erfüllt mit Kennzeichnung (§7) |
| NFR-02 Reaktionszeit | Z4 | – (QS-02) | UC-04, UC-05, UC-09 | TC-19 | bestanden |
| NFR-03 Bedienbarkeit | Z4.2 | – (QS-03) | UC-04 | TC-20 | bestanden mit Kennzeichnung (§7) |

## 3. Anforderung → Architektur und Detailentwurf

Architekturentscheidungen: [ADR-01](architecture/adr/ADR-01-schichtenarchitektur.md) Schichtenarchitektur, [ADR-02](architecture/adr/ADR-02-lokale-speicherung.md) lokale Speicherung hinter einer Repository-Schnittstelle, [ADR-03](architecture/adr/ADR-03-javascript-ohne-framework.md) JavaScript ohne Framework. Komponenten: [Komponenten und Schnittstellen](architecture/02_komponenten.md) mit Komponentendiagramm.

| Anforderung | ADR | Komponente(n) | Entwurf |
|---|---|---|---|
| REQ-01; D-02 | ADR-01, ADR-03 | TurnierAnsicht, TurnierService, Fachobjekte & Validierung | [Klassendiagramm](design/01_klassendiagramm.md), [Datenmodell](design/02_datenmodell.md) §5, [UI-Entwurf](design/06_ui-entwurf.md) §2.3 (Ersetzen-Dialog) |
| REQ-02 bis REQ-04; D-03, D-05 | ADR-01 | TurnierAnsicht, TurnierService, Fachobjekte & Validierung | [Klassendiagramm](design/01_klassendiagramm.md) §3, [UI-Entwurf](design/06_ui-entwurf.md) §2.3 |
| REQ-05, REQ-06; D-04 | ADR-01 | SpielplanGenerator, Fachobjekte & Validierung | [Spielplan-Ablauf](design/03_ablauf-spielplan.md), [Datenmodell](design/02_datenmodell.md) (`runde`) |
| REQ-07 | ADR-01, ADR-03 | SpielplanAnsicht | [UI-Entwurf](design/06_ui-entwurf.md) §2.4 |
| REQ-08, REQ-09 | ADR-01, ADR-02 | SpielplanAnsicht, TurnierService, Fachobjekte & Validierung, LocalStorageAdapter | [Ergebnis-Ablauf](design/04_ablauf-ergebnis-eintragen.md), [UI-Entwurf](design/06_ui-entwurf.md) §2.5 |
| REQ-10 bis REQ-13; D-01 | ADR-01 | TabellenRechner, TabellenAnsicht | [Klassendiagramm](design/01_klassendiagramm.md), [Datenmodell](design/02_datenmodell.md) (Tabelle wird nicht gespeichert), [UI-Entwurf](design/06_ui-entwurf.md) §2.6 |
| REQ-14; D-02 | ADR-02 | LocalStorageAdapter (ITurnierRepository) | [Datenmodell](design/02_datenmodell.md) §3 bis §5 |
| REQ-15 | ADR-01 | TurnierService, Fachobjekte & Validierung, TurnierAnsicht | [Klassendiagramm](design/01_klassendiagramm.md) (Status), [UI-Entwurf](design/06_ui-entwurf.md) §2.3 |
| REQ-16, REQ-17 | ADR-02, ADR-03 | Startmodul, Browser-API `localStorage` | [Startweg](design/07_startweg.md), [Verteilung](architecture/03_verteilung.md) |
| NFR-01 bis NFR-03 | ADR-01, ADR-02, ADR-03 | alle | [Qualitätsszenarien](architecture/04_qualitaetsszenarien.md) QS-01 bis QS-03, [ADR↔NFR-Zuordnung](architecture/05_adr-nfr-mapping.md), [Entwurfsprinzipien](design/05_entwurfsprinzipien.md) |

## 4. Anforderung → Code → automatisierte Tests

Pfade relativ zu `src/` bzw. `tests/`. Die Zuordnung der Komponenten zu Dateien steht auch in [Komponenten](architecture/02_komponenten.md) §2 und im [Klassendiagramm](design/01_klassendiagramm.md) §7.

| Anforderung | Oberfläche (`ui/`) | Anwendungssteuerung (`app/turnier-service.js`) | Domäne / Speicher | Unit | Integration | System (BST) |
|---|---|---|---|---|---|---|
| REQ-01 | `turnier-ansicht.js` (Formular, Ersetzen-Dialog) | `turnierAnlegen` | `domain/fachobjekte.js` `erstelleTurnier`; `domain/domaenen-validierung.js` `pruefeTurniername` | `turnier-service`, `fachobjekte`, `domaenen-validierung` | `turnier-ablauf` | TC-01 |
| REQ-02 bis REQ-04 | `turnier-ansicht.js` | `teamHinzufuegen`, `teamUmbenennen`, `teamEntfernen` | `erstelleMannschaft`, `pruefeTeamname`, `pruefePlatzFuerMannschaft` | `turnier-service`, `domaenen-validierung`, `fachobjekte` | `turnier-ablauf` | TC-02 bis TC-04 |
| REQ-05, REQ-06 | `turnier-ansicht.js` (Knopf ab 4) | `spielplanErzeugen` | `domain/spielplan-generator.js` `generieren`, `pruefeSpielplan`; `pruefeTeamanzahl`; `domain/konstanten.js` | `spielplan-generator`, `domaenen-validierung`, `turnier-service` | `turnier-ablauf` | TC-05, TC-06 |
| REQ-07 | `spielplan-ansicht.js` (Runden-Reiter) | `zustandLesen` | – | – | – | TC-07 |
| REQ-08, REQ-09 | `spielplan-ansicht.js`, `eingabe.js` | `ergebnisSetzen` | `setzeEndstand`, `pruefeEndstand` | `eingabe`, `fachobjekte`, `domaenen-validierung`, `turnier-service` | `turnier-ablauf` | TC-08, TC-09 |
| REQ-10 bis REQ-13 | `tabellen-ansicht.js` | `zustandLesen` (berechnet die Tabelle) | `domain/tabellen-rechner.js` `berechnen` | `tabellen-rechner`, `turnier-service` | `turnier-ablauf` | TC-10 bis TC-13 |
| REQ-14 | `main.js` (Start) | Laden im Konstruktor, Speichern in `#uebernehmen` | `storage/local-storage-adapter.js`, `turnier-struktur.js`, `turnier-repository.js`, `speicher-fehler.js` | `local-storage-adapter`, `turnier-service` | `speicherung`, `turnier-ablauf` | TC-14 |
| REQ-15 | `turnier-ansicht.js` (Hinweis, keine Knöpfe) | Aufruf von `pruefeTeamAenderung` | `domaenen-validierung.js` | `domaenen-validierung`, `turnier-service` | `turnier-ablauf` | TC-15 |
| REQ-16 | `index.html` (keine Anmeldung) | – | – | – | – | TC-16 |
| REQ-17 | `index.html` (keine externen Dateien) | – | `localStorage`, keine Netzwerkzugriffe | `projekt-konfiguration` | `turnier-ablauf` (ein Schlüssel) | TC-17, „Gesamt“ |
| NFR-01 | `styles.css` (Raster, ab 900 px einspaltig) | – | – | – | – | TC-18 (Chromium) |
| NFR-02 | `main.js` (`aktualisiere`) | `zustandLesen` | `berechnen` | `tabellen-rechner` (Berechnung) | – | TC-19 |
| NFR-03 | `spielplan-ansicht.js` (Felder und Knopf je Spiel) | – | – | – | – | – (manuell, TC-20) |

## 5. Detailentscheidungen D-01 bis D-05

| Entscheidung | Anforderung | Code | Testfall |
|---|---|---|---|
| D-01 Wettbewerbsrang (1, 1, 3), alphabetisch im Gleichstand | REQ-12 | `tabellen-rechner.js` | TC-12 |
| D-02 genau ein Turnier, Ersetzen nur nach Bestätigung | REQ-01, REQ-14 | `turnier-service.js` `turnierAnlegen`, `turnier-ansicht.js` (Dialog) | TC-01, TC-14 |
| D-03 Namen trimmen, Duplikate ohne Beachtung der Groß-/Kleinschreibung | REQ-02, REQ-03 | `domaenen-validierung.js` `bereinigeTeamname`, `pruefeTeamname` | TC-02, TC-03 |
| D-04 organisatorische Spielrunden, Freilos bei ungerader Anzahl | REQ-06, REQ-07 | `spielplan-generator.js` | TC-06, TC-07 |
| D-05 neunte Mannschaft schon beim Hinzufügen abgelehnt | REQ-02, REQ-05 | `pruefePlatzFuerMannschaft` | TC-05 |

## 6. Änderungsanforderung CR-01

| Änderungsdokument | Entscheidung | Betroffene REQ | Use Cases | Entwurf / Code | Testfälle | Stand |
|---|---|---|---|---|---|---|
| [CR-01](02_change-request.md) | 4–8 Teams, einfache Liga, Sperre nach Spielplan | REQ-05, REQ-06, REQ-15 | UC-02, UC-03, UC-11 | Spielplan-Ablauf, Klassendiagramm (Status); `konstanten.js`, `domaenen-validierung.js`, `spielplan-generator.js`, `turnier-service.js`, `turnier-ansicht.js` | TC-05, TC-06, TC-15 (TC-CR01-01 bis -06) | **umgesetzt und geprüft** |

Laut Mitteilung von Prof. Petersen vom 01.12.2026 wird keine zusätzliche externe Änderungsanforderung gestellt. CR-01 dokumentiert die eigene Umfangsentscheidung vom 18.11.2026.

## 7. Teststatus je Testfall

Erwartete Ergebnisse: [Testkonzept](testing/01_testkonzept.md) §6. Abgleich mit allen Akzeptanzkriterien: [Akzeptanztests](testing/03_akzeptanztests.md). Zusammenfassung: [Testbericht](testing/04_testbericht.md).

Unit- und Integrationstests (199) liefen in U-C und U-W bestanden (TL-26, TL-30), ESLint fehlerfrei. Der BST lief in U-C (TL-24). Die Spalte U-W nennt nur, was der Projektverantwortliche **ausdrücklich** gemeldet hat.

| TC | Anforderung | U-C (Claude) | U-W (manuell) | Status |
|---|---|---|---|---|
| TC-01 | REQ-01, D-02 | BST, Unit, Integration bestanden (TL-22, TL-24) | Turnier angelegt (TL-20) | **bestanden** |
| TC-02 | REQ-02, D-03 | bestanden (TL-22, TL-24) | Duplikat ohne Beachtung der Groß-/Kleinschreibung abgelehnt (TL-20) | **bestanden** |
| TC-03 | REQ-03 | bestanden (TL-24) | Umbenennen in Chrome und Edge (TL-32) | **bestanden** |
| TC-04 | REQ-04 | bestanden (TL-24) | Entfernen in Chrome und Edge (TL-32) | **bestanden** |
| TC-05 | REQ-05, D-05 | bestanden (TL-24) | – | **bestanden** |
| TC-06 | REQ-06, D-04 | bestanden (TL-22, TL-24) | 5 Runden mit 10 Spielen (TL-20) | **bestanden** |
| TC-07 | REQ-07 | bestanden (TL-24) | – | **bestanden** |
| TC-08 | REQ-08, UC-10 | erst fehlgeschlagen (TL-23, **F-01**, Issue #50), nach Korrektur bestanden (TL-24) | `-1` und `1,5` mit Meldung am Spiel abgelehnt (TL-27) | **bestanden** (nach F-01) |
| TC-09 | REQ-09 | bestanden (TL-22, TL-24) | Ergebnisse korrigiert (TL-20, TL-28) | **bestanden** |
| TC-10 | REQ-10 | bestanden (TL-22, TL-24) | Punkte korrekt (TL-20) | **bestanden** |
| TC-11 | REQ-11 | bestanden (TL-22, TL-24) | S, U, N, Tore, TD korrekt (TL-20) | **bestanden** |
| TC-12 | REQ-12, D-01 | bestanden (TL-22, TL-24) | Punktgleichstand über die TD aufgelöst (TL-20) | **bestanden** |
| TC-13 | REQ-13 | bestanden (TL-24) | – | **bestanden** |
| TC-14 | REQ-14, D-02 | bestanden (TL-22, TL-24, TL-30) | alle 10 Ergebnisse nach F5 vorhanden (TL-20); Neuladen in Chrome und Edge (TL-32) | **bestanden** |
| TC-15 | REQ-15 | bestanden (TL-22, TL-24) | – | **bestanden** |
| TC-16 | REQ-16 | bestanden (TL-24) | Navigation geprüft (TL-20, TL-32) | **bestanden** |
| TC-17 | REQ-17 | bestanden (TL-22, TL-24) | – | **bestanden** |
| TC-18 | NFR-01 | Chromium 153 unter Linux bei 1366 × 768, alle Pflichtaktionen, kein horizontales Scrollen (TL-24) | Windows 11, Chrome 158.0.8127.108 und Edge 158.0.4370.61: Umbenennen, Entfernen, Navigation, Ergebnisse, Tabelle, Neuladen (TL-28, TL-32); 1366 × 768 über Gerätesimulation (TL-33); Edge mit 5 statt 4 Mannschaften (A-01) | **erfüllt mit Kennzeichnung:** 1366 × 768 nur als Gerätesimulation; 100 % Zoom nicht ausdrücklich protokolliert |
| TC-19 | NFR-02 | bestanden, Maximum 3 ms bei 28 Ergebnissen (TL-24) | – | **bestanden** |
| TC-20 | NFR-03 | – | Testperson ohne MatchDay-Erfahrung: 29 s, 19 s, 16 s (TL-29) | **bestanden** (3 von 3 ≤ 60 s) **mit Kennzeichnung:** Einweisungsdauer nicht gemessen, Vorbedingung ≤ 5 min nicht belegt |

## 8. Vollständigkeitsprüfung (09.12.2026)

- Alle **17 REQ** und **3 NFR** haben Ziel, Use Case, Architektur- und Entwurfsbezug, Code und mindestens einen ausgeführten Testfall (§2 bis §4, §7).
- Alle **34 Akzeptanzkriterien** sind mit ausgeführten Tests belegt ([Akzeptanztests](testing/03_akzeptanztests.md)).
- **Gegenproben:** 71 von 71 absichtlich eingebauten Fehlern wurden erkannt (G-01 bis G-71, Testprotokoll §3).
- **Befunde:** F-01 als Issue #50 erfasst, behoben und bestätigt; keine offenen Fehler.
- **Verweise:** Alle relativen Links im Repository wurden am 09.12.2026 automatisch geprüft (Abschlusskontrolle).
