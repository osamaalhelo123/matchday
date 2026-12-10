# Changelog – MatchDay

## [v1.0] – Phase 7: Abschluss und Abgabe (Tag auf dem Merge-Commit von PR #51)

### Hinzugefügt
- Abschlusskontrolle `docs/06_abschlusskontrolle.md` mit der Checkliste der Aufgabe, durchgeführten Prüfungen und offenen Punkten (#45, #46).
- Projektreflexion `docs/04_reflexion.md`: Entwurf von Claude (09.12.), persönliche Endfassung des Projektverantwortlichen auf Grundlage seiner Interviewantworten (10.12., #43).
- Testprotokoll: TL-33 (Angabe zur Gerätesimulation bei 1366 × 768), TL-34 (Abschlussprüfung) und TL-35 (frischer Klon unter Windows mit Installation, Tests, Lint und Start).

### Geändert
- Dokumente nach Empfehlung von Prof. Petersen in Lesereihenfolge nummeriert (`git mv`), alle Verweise angepasst; README mit Lesereihenfolge der sieben Artefakte (#45).
- Traceability-Matrix abgeschlossen: Anforderung → Quelle → Architektur/Entwurf → Code → Test → Ergebnis (#42).
- KI-Nutzung: Richtigstellung zu Tag/Release v0.3, Eintrag Phase 6/7, Zusammenfassung und Erklärung zur Verantwortung (#44, #3).
- TC-18/NFR-01 als erfüllt mit Kennzeichnung bewertet (Gerätesimulation, Zoom nicht protokolliert); Akzeptanztests und Testbericht angepasst (#35).
- Veraltete Statusangaben in 16 Dokumenten mit datiertem Hinweis zum Endstand ergänzt; Einleitung der Anforderungen aktualisiert.

### Behoben
- Toter Link auf den Systemvergleich in `docs/requirements/README.md`.

## [v0.9] – Phase 6: Änderungsanforderung abgeschlossen (Tag noch zu setzen)

### Geändert
- CR-01 (`docs/02_change-request.md`, Issues #38 bis #41): Status auf „vollständig umgesetzt und geprüft“; Impact-Analyse um die tatsächliche Umsetzung in Entwurf, Code und Tests ergänzt; die geplanten Prüffälle TC-CR01-01 bis -06 den ausgeführten Testfällen TC-05, TC-06 und TC-15 zugeordnet.
- Veraltete offene Punkte bereinigt: `02_stakeholder.md` §6 zeigt jetzt die Entscheidungen zu OFF-01 bis OFF-06; `10_konflikte.md` §4 abgehakt; `05_anforderungen.md` §5 (OFF-05 in NFR-01 konkretisiert); Traceability §4 (CR-01 umgesetzt).

## [v0.3] – 2026-12-09

### Hinzugefügt
- Technisches Projektgerüst für Phase 4 (#23): `package.json` mit den Skripten `dev`, `test` und `lint`, Vite-Konfiguration für den lokalen Start unter `127.0.0.1:5173`, ESLint-Konfiguration, `.gitignore`, minimale Startseite und ein erster Konfigurationstest; `package-lock.json` nach der ersten Installation.
- Fachobjekte und Eingabevalidierung (#24): `src/domain/fachobjekte.js` (Turnier, Mannschaft, Spiel), `src/domain/domaenen-validierung.js` mit den Regeln für Turnier- und Mannschaftsnamen, Mannschaftsanzahl, Endstände und Teamsperre sowie Unit-Tests.
- Spielplan-Generator (#25): `src/domain/spielplan-generator.js` erzeugt die Jeder-gegen-jeden-Runde in Spielrunden nach dem Kreisverfahren (Freilos bei ungerader Anzahl) und prüft das Ergebnis selbst; Unit-Tests für 3 bis 9 Mannschaften.
- Tabellenrechner (#26): `src/domain/tabellen-rechner.js` berechnet SP, S, U, N, T, GT, TD und PKT aus den gewerteten Spielen, sortiert nach Punkten, Tordifferenz und Toren und vergibt bei vollständigem Gleichstand denselben Rang (1, 1, 3) mit alphabetischer Anzeige (D-01); Unit-Tests.
- Lokale Datenspeicherung (#27): `src/storage/local-storage-adapter.js` speichert genau ein Turnier unter `matchday.turnier.v1` im Format `{ schemaVersion: 1, turnier }` und lädt es wieder; Strukturprüfung nach `02_datenmodell.md` §4, `SpeicherFehler` mit verständlichen Meldungen, beschädigte Daten werden nie still überschrieben; Unit-Tests und erster Integrationstest.
- Entscheidung D-05 (03.12.2026, #49): höchstens 8 Mannschaften; die neunte wird bereits beim Hinzufügen abgelehnt (`pruefePlatzFuerMannschaft`).
- TurnierService (#49): `src/app/turnier-service.js` koordiniert Domäne und Speicher, Ersetzen nur mit Bestätigung, Teamsperre, Speicherfehler ohne falschen Erfolg, fachliche Prüfung geladener Daten; IDs `turnier-001`, `team-1` …
- Oberfläche (#28–#30): Turnier und Mannschaften, Spielplan und Ergebnisse, Ligatabelle im Design A (`src/ui/`, `src/main.js`, `src/index.html`, `src/styles.css`).
- README mit Projektstruktur und Bedienungsanleitung; Code-Traceability in `docs/03_traceability.md` §9 (#31).
- Testprotokoll `docs/testing/02_testprotokoll.md` mit allen tatsächlich ausgeführten Testläufen und Gegenproben.
- Testkonzept `docs/testing/01_testkonzept.md` mit Testebenen, Werkzeugen, Strategie und erwarteten Ergebnissen für TC-01 bis TC-20 (#32).
- Integrationstest `tests/integration/turnier-ablauf.test.js`: TurnierService, Domäne und Speicher-Adapter zusammen, inkl. Neuladen, Speicherfehler und beschädigter Daten (#34).
- Automatisierter Browser-Systemtest `tests/system/browser-systemtest.mjs` für TC-01 bis TC-19 mit Playwright (nicht Teil von `npm test`) (#35).
- Gegenproben am TurnierService (G-47 bis G-59, #33) und an der Oberfläche (G-60 bis G-71, #35); Teststatus je Testfall in `docs/03_traceability.md` §10.
- Akzeptanztests `docs/testing/03_akzeptanztests.md`: alle 34 Akzeptanzkriterien und NFR-01 bis NFR-03 mit Prüfschritt, erwartetem Ergebnis, Testfall und Nachweis (#36).
- Testbericht `docs/testing/04_testbericht.md` mit Ergebnissen je Testebene, Testabdeckung, Gegenproben, Befund F-01 und Abweichungen; Bug-Issue #50 für F-01 (#37).

### Geändert
- Rückmeldung Prof. Petersen (06.12.2026): Komponentendiagramm mit TurnierService und getrennten Oberflächen-Komponenten; NFRs messbar formuliert und NFR-01 als Portabilität statt Kompatibilität eingeordnet; „Turnier anlegen“ (US-01, REQ-01, Akzeptanzkriterien) an einer Stelle zusammengeführt; Alternativabläufe der Use Cases mit Schrittbezug.
- Coding-Standard mit der tatsächlichen Konfiguration abgeglichen und am 03.12.2026 angenommen.
- README: Startanleitung nach erfolgreichem lokalem Test aktualisiert.
- ESLint-Konfiguration: Node- und Browser-Globals für den Browser-Systemtest `tests/system/*.mjs` (#35).

### Behoben
- F-01 (#29, #35, Bug-Issue #50): Bei „−1“ oder „1,5“ im Torfeld blockierte die eingebaute Browser-Prüfung das Absenden, sodass die Meldung der App am Spiel fehlte. Das Ergebnisformular prüft jetzt immer selbst (`novalidate`).

### Stand und Einschränkungen
- MVP-Umfang auf dem Arbeitsbranch implementiert. Phase 5: 199 von 199 Tests und Lint bei Claude und unter Windows bestanden (TL-26, TL-30), Browser-Systemtest 19 von 19 (TL-24), TC-20 mit Testperson bestanden (TL-29), TC-18 in Chrome 158 und Edge 158 unter Windows 11 geprüft (TL-28, TL-32). Offene Nachweise: Fenstergröße 1366 × 768 in Chrome, 100 % Zoom, Einweisungsdauer bei TC-20 (Issue #35).
- Projektgerüst am 03.12.2026 vom Projektverantwortlichen unter Windows geprüft (`npm install`, `npm run dev`, `npm test`, `npm run lint` erfolgreich).
- Unit-Tests zu #24 am 03.12.2026 von Claude und vom Projektverantwortlichen unter Windows ausgeführt: jeweils 54 von 54 bestanden; `npm run lint` ohne Fehler (siehe `docs/testing/02_testprotokoll.md`).
- D-05 und #25 am 03.12.2026 von Claude und vom Projektverantwortlichen unter Windows geprüft: jeweils 86 von 86 Tests bestanden; `npm run lint` ohne Fehler (TL-11, TL-12).
- #26 am 03.12.2026 von Claude und vom Projektverantwortlichen unter Windows geprüft: jeweils 114 von 114 Tests bestanden; `npm run lint` ohne Fehler; manuelle Tabellenausgabe mit Rang `1, 2, 2, 4` wie erwartet (TL-13, TL-14).
- #27: 157 von 157 Tests bei Claude und beim Projektverantwortlichen unter Windows bestanden, Lint ohne Fehler; Probe mit echtem Browser-Speicher bei beiden erfolgreich (TL-15 bis TL-17).
- #49 und Oberfläche: 191 von 191 Tests und kompletter Browserablauf bei Claude (TL-18, TL-19) und beim Projektverantwortlichen unter Windows (TL-20).

## [v0.2] – 2026-12-02

### Hinzugefügt
- UML-Klassendiagramm mit den zentralen Fachklassen, Verantwortlichkeiten und Beziehungen.
- Ablaufdiagramm für den Use Case „Ergebnis eintragen“.
- Ablaufdiagramm für die Erzeugung des Spielplans mit organisatorischen Spielrunden.
- Datenmodell mit JSON-Speicherstruktur und den zugehörigen Datenbeziehungen.
- Dokumentation der angewendeten Entwurfsprinzipien und ihrer Begründung.
- UI-Entwurf im abgestimmten Schwarz-Grün-Design.
- Dokumentation des Coding-Standards und des lokalen Startwegs.
- Erweiterte Traceability-Matrix mit Zuordnung der Anforderungen zu Architektur- und Entwurfsartefakten.

### Hinzugefügt – Architektur aus Phase 2 (30.11.–01.12.2026)

*Nachgetragen am 03.12.2026 anhand der Git-Historie. Diese Arbeiten sind im Stand von `v0.2` enthalten; Tag und Release `v0.2` wurden dafür nicht verändert.*

- 30.11.2026: Architekturstil „modularer Monolith mit Schichten“ (UI, Anwendungssteuerung, Domäne, Persistenz) mit Alternativenvergleich (`docs/architecture/01_architekturstil.md`; Commits `8cc209c`, `f864753`) – Issue #14.
- 30.11.2026: Qualitätsszenarien QS-01 bis QS-03 (`docs/architecture/04_qualitaetsszenarien.md`; Commit `8cc209c`) – Issue #14.
- 30.11.2026: Komponentenbeschreibung mit erstem Komponentendiagramm und Verteilungsbeschreibung (`docs/architecture/02_komponenten.md`, `komponentendiagramm.png`, `03_verteilung.md`; Commit `8cc209c`) – Issue #15.
- 30.11.2026: Drei Architekturentscheidungen ADR-01 (Schichtenarchitektur), ADR-02 (lokale Speicherung) und ADR-03 (JavaScript ohne Framework) (`docs/architecture/adr/`; Commit `2f8784b`, Status am selben Tag vereinheitlicht und bestätigt) – Issue #16.
- 30.11.2026: Zuordnung der ADRs zu den nichtfunktionalen Anforderungen (`docs/architecture/05_adr-nfr-mapping.md`; Commit `8cc209c`) und Traceability-Matrix um die Architekturentscheidungen ergänzt (Commit `e8fa6db`) – Issue #17.
- 01.12.2026: UML-Komponentendiagramm überarbeitet und UML-Verteilungsdiagramm ergänzt, jeweils als PNG und SVG (`docs/architecture/komponentendiagramm.*`, `verteilungsdiagramm.*`; Commit `694857c`) – Issue #15.

### Geändert
- Detailentscheidungen für die Umsetzung konkretisiert:
  - D-01: Geteilte Tabellenplätze werden beispielsweise als 1, 1, 3 dargestellt; bei gleicher Platzierung erfolgt die alphabetische Anzeige.
  - D-02: Es wird genau ein Turnier gespeichert. Ein neues Turnier ersetzt das bestehende erst nach ausdrücklicher Bestätigung.
  - D-03: Leerzeichen am Anfang und Ende von Mannschaftsnamen werden entfernt. Doppelte Namen werden unabhängig von Groß- und Kleinschreibung erkannt.
  - D-04: Der Spielplan wird in organisatorische Spielrunden unterteilt.
- Anforderungen und User Stories an die bestätigten Detailentscheidungen angepasst.
- Traceability-Matrix um die Nachweise aus Phase 3 erweitert.

### Stand und Einschränkungen
- `v0.2` kennzeichnet den dokumentierten Detailentwurf, noch keine lauffähige Programmversion.
- Klassendiagramm, Ablaufdiagramme, Datenmodell und UI-Entwurf sind dokumentiert.
- Implementierung und automatisierte Tests stehen noch aus.
- Die vorgesehenen Testfall-IDs sind noch keine ausgeführten oder bestandenen Tests.
- Die Entwurfsartefakte bilden die Grundlage für Phase 4 – Implementierung.


## [v0.1] – 2026-11-28

### Hinzugefügt
- Anforderungsdokumentation für das Liga-MVP von MatchDay: Produktvision, Stakeholder und Nutzerrollen, Ziele und Zielbaum, Epics und User Stories mit Akzeptanzkriterien.
- Funktionale Anforderungen REQ-01 bis REQ-17 und messbare nichtfunktionale Anforderungen NFR-01 bis NFR-03 einschließlich Randbedingungen.
- Use-Case-Beschreibungen und überarbeitetes UML-Use-Case-Diagramm.
- Anforderungserhebung mit drei anonymisierten Interviews, Member Checking, 100-Dollar-Priorisierung sowie Systemvergleich.
- Glossar, MoSCoW-Priorisierung, Konflikt- und Entscheidungsdokumentation.
- Änderungsdokumentation mit Impact-Analyse (`docs/02_change-request.md`).
- Requirements-Review (`docs/requirements/11_review-v0.1.md`) und erste Traceability-Matrix (`docs/03_traceability.md`).

### Geändert
- Umfang des MVP auf eine lokale Liga-Webanwendung für 4 bis 8 Mannschaften konkretisiert; ein K.-o.-Modus gehört nicht zum Pflichtumfang.
- Tabellenregeln festgelegt: Punkte, Tordifferenz, erzielte Tore; bei vollständigem Gleichstand gleicher Tabellenplatz.
- Mannschaftsänderungen nach Erstellung des Spielplans ausgeschlossen.
- Funktionale Anforderungen, Qualitätsanforderungen, Zielbaum und Use-Case-Diagramm nach Rückmeldung von Prof. Petersen überarbeitet.
- Querverweise zwischen Anforderungen, User Stories und Priorisierung abgeglichen.

### Stand und Einschränkungen
- `v0.1` kennzeichnet den dokumentierten Anforderungsstand, **noch keine lauffähige Programmversion**.
- Architektur, Design, Implementierung und ausgeführte Tests folgen in späteren Meilensteinen.
- Die Traceability-Matrix wird in späteren Phasen um konkrete Architektur-, Code- und Testnachweise ergänzt.
