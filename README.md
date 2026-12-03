# MatchDay – Fußballturniere einfach organisieren
MatchDay – Software Engineering Projekt, Hochschule Flensburg, WS 2026/27

**Software-Engineering-Projekt | Hochschule Flensburg | Wintersemester 2026/27**

MatchDay ist eine lokal nutzbare Webanwendung zur Organisation kleiner Hobby-Fußballligen. Eine Turnierleitung soll Mannschaften verwalten, einen Spielplan erstellen, Ergebnisse eintragen oder korrigieren und eine automatisch berechnete Ligatabelle anzeigen können.

> **Projektstand (03.12.2026):** Anforderungen, Architektur und Detailentwurf sind dokumentiert (Meilenstein `v0.2`). **Phase 4 – Implementierung** ist der nächste Arbeitsschritt bzw. befindet sich in Vorbereitung. Die nachstehend beschriebenen Funktionen sind der geplante MVP-Umfang und noch nicht als vollständig implementiert oder getestet zu verstehen.

## Geplanter Funktionsumfang (MVP)

- **Ein Turnier lokal verwalten:** Es wird genau ein Turnier im Browser gespeichert. Vor dem Ersetzen eines bestehenden Turniers ist eine ausdrückliche Bestätigung erforderlich.
- **4 bis 8 Mannschaften:** Teams hinzufügen, umbenennen und entfernen, solange noch kein Spielplan erstellt wurde. Leere und doppelte Namen werden abgelehnt; Groß-/Kleinschreibung wird beim Vergleich nicht berücksichtigt.
- **Jeder-gegen-jeden-Spielplan:** Jede Mannschaft spielt genau einmal gegen jede andere. Begegnungen werden in organisatorische Runden aufgeteilt; bei ungerader Mannschaftszahl gibt es Freirunden.
- **Ergebnisse erfassen und korrigieren:** Zulässig sind nichtnegative ganze Torzahlen.
- **Ligatabelle automatisch berechnen:** Punkte nach dem Schema 3/1/0, Spiele, Siege, Unentschieden, Niederlagen, Tore, Gegentore und Tordifferenz.
- **Tabellenplätze bestimmen:** Sortierung nach Punkten, Tordifferenz und erzielten Toren. Bei vollständigem Gleichstand erhalten Teams denselben Rang (z. B. 1, 1, 3) und werden innerhalb der Ranggruppe alphabetisch angezeigt.
- **Lokale Nutzung ohne Benutzerkonto:** Keine zentrale Datenbank, kein Login und keine Live-Synchronisierung zwischen Geräten.

**Nicht Teil des MVP:** K.-o.-Phase, Spielerstatistiken, Benutzerkonten, Online-Mehrspielerbetrieb und Echtzeit-Synchronisierung.

## Technik und Architektur

| Bereich | Geplante Umsetzung |
|---|---|
| Oberfläche | HTML, CSS und Vanilla JavaScript (ES-Module) |
| Architektur | Modularer Monolith mit getrennten Schichten für UI, Steuerung, Fachlogik und Speicherung |
| Datenhaltung | Browser-`localStorage` hinter einer Repository-Schnittstelle |
| Lokaler Entwicklungsserver | Vite (als Entwicklungswerkzeug, **kein** Frontend-Framework) |
| Qualitätssicherung | Automatisierte Unit-Tests, ergänzend Integrations-, System- und Akzeptanztests |

Die Architekturentscheidungen sind als [ADR-01 bis ADR-03](docs/architecture/adr/) dokumentiert.

## Anwendung lokal starten

**Voraussetzungen:** Git sowie Node.js ab Version 22.13 mit npm.

```bash
npm install      # einmalig: Vite und ESLint lokal installieren (Internet nötig)
npm run dev      # App starten, dann http://127.0.0.1:5173/ im Browser öffnen
npm test         # automatisierte Tests ausführen
npm run lint     # Code mit ESLint prüfen
```

Der Server wird im Terminal mit `Strg + C` beendet. Ist Port 5173 bereits belegt, bricht Vite mit einer Fehlermeldung ab, statt auf einen anderen Port zu wechseln – sonst wären die im Browser gespeicherten Daten unter der neuen Adresse nicht sichtbar. Unter Windows-PowerShell können die Befehle bei Bedarf als `npm.cmd install` usw. aufgerufen werden.

**Geprüft am 03.12.2026** auf dem Branch `phase-4-implementierung` (Windows, Node.js v26.14.0, npm 11.21.3): Installation, Start, Tests und Lint erfolgreich. Zu diesem Zeitpunkt enthielt die App nur das Projektgerüst; die Turnierfunktionen folgen. Details stehen im [lokalen Startweg](docs/design/startweg.md#6-umsetzungsstand-in-phase-4-nachtrag-03122026). Die Bedienungsanleitung wird nach der Implementierung ergänzt.

## Dokumentation

| Bereich | Datei / Ordner |
|---|---|
| Anforderungen, User Stories und Use Cases | [`docs/requirements/`](docs/requirements/) |
| Architektur, Diagramme und ADRs | [`docs/architecture/`](docs/architecture/) |
| Klassendiagramm, Abläufe, Datenmodell und UI-Entwurf | [`docs/design/`](docs/design/) |
| UI-Referenz (Schwarz-Grün-Design) | [`docs/design/ui-referenz.png`](docs/design/ui-referenz.png) |
| Coding-Standard | [`docs/coding-standard.md`](docs/coding-standard.md) |
| Traceability-Matrix | [`docs/traceability.md`](docs/traceability.md) |
| KI-Nutzung | [`docs/ki-nutzung.md`](docs/ki-nutzung.md) |
| Versionshistorie | [`CHANGELOG.md`](CHANGELOG.md) |
| Tests (im Aufbau) | [`tests/`](tests/) und [`docs/testing/`](docs/testing/) |

## Entwicklungsstand und Meilensteine

| Version / Phase | Bedeutung | Stand |
|---|---|---|
| `v0.1` – Anforderungen | Anforderungserhebung, Spezifikation und Review | Dokumentiert |
| Phase 2 – Architektur | Architekturstil, Komponenten, Verteilung und ADRs | Dokumentiert |
| `v0.2` – Detailentwurf | Klassendiagramm, Abläufe, Datenmodell, UI und Entwurfsprinzipien | Dokumentiert, einschließlich Phase 2 |
| `v0.3` – Implementierung | Lauffähige Anwendung mit testbarer Fachlogik | Ausstehend |
| `v1.0` – Abschluss | Abnahme, Dokumentation und finale Abgabe | Ausstehend |

Die tatsächlichen Releases und Commits sind unter **Releases** und **History** in GitHub nachvollziehbar.

## Hinweise zur lokalen Speicherung

Turnierdaten sollen im `localStorage` des verwendeten Browsers gespeichert werden. Sie werden **nicht** zwischen Browsern oder Geräten synchronisiert. Das Löschen von Browserdaten oder die Nutzung einer anderen lokalen Adresse kann dazu führen, dass gespeicherte Turniere nicht mehr angezeigt werden.

## KI-Unterstützung

ChatGPT und Claude unterstützen bei Planung, Dokumentation bzw. Implementierung. Art und Umfang der Unterstützung sowie eigene Entscheidungen, Überprüfungen und Änderungen werden in [`docs/ki-nutzung.md`](docs/ki-nutzung.md) dokumentiert. Automatisierte Tests werden erst dann als bestanden bezeichnet, wenn sie tatsächlich ausgeführt wurden.
