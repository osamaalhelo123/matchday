# MatchDay – Fußballturniere einfach organisieren

**Software-Engineering-Projekt | Hochschule Flensburg | Wintersemester 2026/27**

MatchDay ist eine lokal nutzbare Webanwendung zur Organisation kleiner Hobby-Fußballligen. Eine Turnierleitung soll Mannschaften verwalten, einen Spielplan erstellen, Ergebnisse eintragen oder korrigieren und eine automatisch berechnete Ligatabelle anzeigen können.

> **Projektstand (10.12.2026):** Alle Anforderungen sind umgesetzt und getestet; `v0.3` (Implementierung und Tests) ist veröffentlicht. Die Änderungsanforderung CR-01 (Phase 6) und die Abschlussdokumentation (Phase 7) sind fertig und liegen im Pull Request #51 zur Übernahme in `main`.

## Funktionsumfang (MVP)

- **Ein Turnier lokal verwalten:** Es wird genau ein Turnier im Browser gespeichert. Vor dem Ersetzen eines bestehenden Turniers ist eine ausdrückliche Bestätigung erforderlich.
- **4 bis 8 Mannschaften:** Teams hinzufügen, umbenennen und entfernen, solange noch kein Spielplan erstellt wurde. Leere und doppelte Namen werden abgelehnt; Groß-/Kleinschreibung wird beim Vergleich nicht berücksichtigt.
- **Jeder-gegen-jeden-Spielplan:** Jede Mannschaft spielt genau einmal gegen jede andere. Begegnungen werden in organisatorische Runden aufgeteilt; bei ungerader Mannschaftszahl ist in jeder Runde eine Mannschaft spielfrei.
- **Ergebnisse erfassen und korrigieren:** Zulässig sind nichtnegative ganze Torzahlen.
- **Ligatabelle automatisch berechnen:** Punkte nach dem Schema 3/1/0, Spiele, Siege, Unentschieden, Niederlagen, Tore, Gegentore und Tordifferenz.
- **Tabellenplätze bestimmen:** Sortierung nach Punkten, Tordifferenz und erzielten Toren. Bei vollständigem Gleichstand erhalten Teams denselben Rang (z. B. 1, 1, 3) und werden innerhalb der Ranggruppe alphabetisch angezeigt.
- **Lokale Nutzung ohne Benutzerkonto:** Keine zentrale Datenbank, kein Login und keine Live-Synchronisierung zwischen Geräten.

**Nicht Teil des MVP:** K.-o.-Phase, Spielerstatistiken, Benutzerkonten, Online-Mehrspielerbetrieb und Echtzeit-Synchronisierung.

## Technik und Architektur

| Bereich | Umsetzung |
|---|---|
| Oberfläche | HTML, CSS und Vanilla JavaScript (ES-Module) |
| Architektur | Modularer Monolith mit getrennten Schichten für UI, Steuerung, Fachlogik und Speicherung |
| Datenhaltung | Browser-`localStorage` hinter einer Repository-Schnittstelle |
| Lokaler Entwicklungsserver | Vite (als Entwicklungswerkzeug, **kein** Frontend-Framework) |
| Qualitätssicherung | 199 automatisierte Unit- und Integrationstests (`npm test`), Browser-Systemtest mit Playwright, Akzeptanztests, ESLint |

Die Architekturentscheidungen sind als [ADR-01 bis ADR-03](docs/architecture/adr/) dokumentiert, die Komponenten im [Komponentendiagramm](docs/architecture/02_komponenten.md).

### Projektstruktur

```text
src/
  index.html, styles.css   Seite und Gestaltung (Design A: dunkel, Grün #3BF15B)
  main.js                  Startmodul: verbindet Speicher, TurnierService und Ansichten
  ui/                      TurnierAnsicht, SpielplanAnsicht, TabellenAnsicht (+ Hilfsmodule)
  app/                     TurnierService (Anwendungssteuerung)
  domain/                  Fachobjekte, Validierung, SpielplanGenerator, TabellenRechner
  storage/                 LocalStorageAdapter (Repository für localStorage)
tests/
  unit/                    Unit-Tests je Modul (node:test)
  integration/             Mehrere Module zusammen (Service, Domäne, Speicher)
  system/                  Browser-Systemtest mit Playwright (nicht Teil von npm test)
```

## Anwendung lokal starten

**Voraussetzungen:** Git sowie Node.js ab Version 22.13 mit npm.

```bash
npm install      # einmalig: Vite und ESLint lokal installieren (Internet nötig)
npm run dev      # App starten, dann http://127.0.0.1:5173/ im Browser öffnen
npm test         # automatisierte Tests ausführen
npm run lint     # Code mit ESLint prüfen
```

Der Server wird im Terminal mit `Strg + C` beendet. Ist Port 5173 bereits belegt, bricht Vite mit einer Fehlermeldung ab, statt auf einen anderen Port zu wechseln – sonst wären die im Browser gespeicherten Daten unter der neuen Adresse nicht sichtbar. Unter Windows-PowerShell können die Befehle bei Bedarf als `npm.cmd install` usw. aufgerufen werden.

**Geprüft am 03.12.2026** auf dem Branch `phase-4-implementierung` (Windows, Node.js v26.14.0, npm 11.21.3): Installation, Start, Tests und Lint erfolgreich (damals mit dem Projektgerüst). Details stehen im [lokalen Startweg](docs/design/07_startweg.md#6-umsetzungsstand-in-phase-4-nachtrag-03122026) und im [Testprotokoll](docs/testing/02_testprotokoll.md).

**Zuletzt geprüft:** `npm test` (199 von 199) und `npm run lint` fehlerfrei unter Windows am 07.12.2026 (Testlauf TL-26) und in Claudes Linux-Umgebung am 09.12.2026 (TL-34). Am 10.12.2026 wurde der komplette Startweg unter Windows in einem frischen Klon erfolgreich nachvollzogen: `npm.cmd install`, `npm.cmd test`, `npm.cmd run lint`, `npm.cmd run dev` und Prüfung im Browser (TL-35).

## Bedienung

1. **Turnier anlegen:** Im Bereich „Turnier“ einen Namen eingeben und „Turnier erstellen“ klicken. Ist schon ein Turnier gespeichert, fragt MatchDay vorher, ob es ersetzt werden soll; „Abbrechen“ lässt es unverändert.
2. **Mannschaften verwalten:** Namen eingeben und „+ Hinzufügen“ klicken (höchstens 8). Mit „Umbenennen“ und „Entfernen“ lassen sich Mannschaften ändern, solange noch kein Spielplan existiert. Leere oder doppelte Namen lehnt MatchDay mit einer Meldung ab.
3. **Spielplan erzeugen:** Bei 4 bis 8 Mannschaften „Spielplan erzeugen“ klicken. Danach sind die Mannschaften gesperrt.
4. **Ergebnisse eintragen:** Im Bereich „Spielplan & Ergebnisse“ die Runde wählen, beim Spiel beide Torzahlen eingeben und „Speichern“ klicken. Ein gespeicherter Endstand lässt sich mit „Korrigieren“ ändern. Ungültige Eingaben (leer, negativ, Kommazahl) werden direkt am Spiel gemeldet.
5. **Ligatabelle ansehen:** Die Tabelle aktualisiert sich nach jedem Ergebnis automatisch (Platz, Mannschaft, SP, S, U, N, T, GT, TD, PKT).

Alle Daten bleiben nach dem Neuladen der Seite erhalten, solange derselbe Browser und dieselbe Adresse (`http://127.0.0.1:5173/`) verwendet werden.

## Dokumentation und Lesereihenfolge

Die Dokumente sind nach einer Empfehlung von Prof. Petersen nummeriert, damit die Lesereihenfolge klar ist. Die Ordner entsprechen der in der Aufgabe empfohlenen Struktur; innerhalb jedes Ordners gibt die Nummer die Reihenfolge an. Die Interviewunterlagen (`docs/requirements/erhebung/`), die ADRs und die Bilder behalten ihre Namen.

| Schritt | Artefakt | Dokumente |
|---|---|---|
| 1 | Requirements | [`docs/requirements/`](docs/requirements/): [Einleitung](docs/requirements/README.md), 01 Vision, 02 Stakeholder, 03 Ziele, 04 User Stories, 05 Anforderungen, 06 Use Cases, 07 Qualitätsanforderungen, 08 Glossar, 09 Priorisierung, 10 Konflikte, 11 Review v0.1; Erhebung in [`erhebung/`](docs/requirements/erhebung/) |
| 2 | Architektur | [`docs/architecture/`](docs/architecture/): 01 Architekturstil, 02 Komponenten (mit Diagramm), 03 Verteilung, 04 Qualitätsszenarien, 05 ADR↔NFR-Zuordnung; [ADR-01 bis ADR-03](docs/architecture/adr/) |
| 3 | Detailentwurf | [`docs/design/`](docs/design/): 01 Klassendiagramm, 02 Datenmodell, 03 Ablauf Spielplan, 04 Ablauf Ergebnis, 05 Entwurfsprinzipien, 06 UI-Entwurf ([UI-Referenz](docs/design/ui-referenz.png)), 07 Startweg |
| 4 | Implementierung | [`src/`](src/), [Coding-Standard](docs/01_coding-standard.md) |
| 5 | Testing | [`tests/`](tests/), [`docs/testing/`](docs/testing/): [01 Testkonzept](docs/testing/01_testkonzept.md), [02 Testprotokoll](docs/testing/02_testprotokoll.md), [03 Akzeptanztests](docs/testing/03_akzeptanztests.md), [04 Testbericht](docs/testing/04_testbericht.md) |
| 6 | Evolution | [Änderungsanforderung CR-01](docs/02_change-request.md), [`CHANGELOG.md`](CHANGELOG.md), Issues, Pull Requests und Tags auf GitHub |
| 7 | Traceability und Reflexion | [Traceability-Matrix](docs/03_traceability.md), [Reflexion](docs/04_reflexion.md), [KI-Nutzung](docs/05_ki-nutzung.md), [Abschlusskontrolle](docs/06_abschlusskontrolle.md) |

## Entwicklungsstand und Meilensteine

| Version / Phase | Bedeutung | Stand |
|---|---|---|
| `v0.1` – Anforderungen | Anforderungserhebung, Spezifikation und Review | Dokumentiert |
| Phase 2 – Architektur | Architekturstil, Komponenten, Verteilung und ADRs | Dokumentiert |
| `v0.2` – Detailentwurf | Klassendiagramm, Abläufe, Datenmodell, UI und Entwurfsprinzipien | Dokumentiert, einschließlich Phase 2 |
| `v0.3` – Implementierung und Tests | Lauffähige Anwendung mit testbarer Fachlogik; Unit-, Integrations-, System- und Akzeptanztests | Veröffentlicht am 09.12.2026 (PR #48, Commit `b121f4f`) |
| `v0.9` – Änderungsanforderung | CR-01 durch alle Artefakte bis zum Test nachgewiesen | Fertig (Commit `b266247`); Tag nach dem Merge von PR #51 |
| `v1.0` – Abschluss | Traceability, Reflexion, KI-Nutzung, Abschlusskontrolle und Abgabe | Fertig in PR #51; Tag auf dem Merge-Commit und Moodle-Abgabe ausstehend |

Die tatsächlichen Releases und Commits sind unter **Releases** und **History** in GitHub nachvollziehbar.

## Hinweise zur lokalen Speicherung

Turnierdaten werden im `localStorage` des verwendeten Browsers gespeichert (Schlüssel `matchday.turnier.v1`). Sie werden **nicht** zwischen Browsern oder Geräten synchronisiert. Das Löschen von Browserdaten oder die Nutzung einer anderen lokalen Adresse kann dazu führen, dass gespeicherte Turniere nicht mehr angezeigt werden.

## KI-Unterstützung

ChatGPT und Claude haben bei Planung, Dokumentation, Implementierung und Tests unterstützt. Art und Umfang der Unterstützung sowie eigene Entscheidungen, Überprüfungen und Änderungen werden in [`docs/05_ki-nutzung.md`](docs/05_ki-nutzung.md) dokumentiert. Automatisierte Tests werden erst dann als bestanden bezeichnet, wenn sie tatsächlich ausgeführt wurden.
