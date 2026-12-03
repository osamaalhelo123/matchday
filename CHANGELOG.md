# Changelog – MatchDay

## [Unreleased]

### Hinzugefügt
- Technisches Projektgerüst für Phase 4 (#23): `package.json` mit den Skripten `dev`, `test` und `lint`, Vite-Konfiguration für den lokalen Start unter `127.0.0.1:5173`, ESLint-Konfiguration, `.gitignore`, minimale Startseite und ein erster Konfigurationstest.

### Stand und Einschränkungen
- Noch keine Turnierfunktionen implementiert.
- `npm test` wurde von Claude ausgeführt (5 von 5 Tests bestanden); `npm install`, `npm run dev` und `npm run lint` sind noch nicht ausgeführt.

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
- Änderungsdokumentation mit Impact-Analyse (`docs/change-request.md`).
- Requirements-Review (`docs/requirements/review-v0.1.md`) und erste Traceability-Matrix (`docs/traceability.md`).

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
