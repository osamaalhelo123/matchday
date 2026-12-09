# MatchDay – Coding-Standard (Phase 3)

**Stand:** 03.12.2026  
**Status:** **Angenommen** am 03.12.2026 durch den Projektverantwortlichen, nach Abgleich mit der tatsächlichen Projektkonfiguration (Abschnitt 6). Entwurf vom 02.12.2026.  
**Gilt für:** MatchDay, MVP mit einer lokalen Jeder-gegen-jeden-Liga (4–8 Mannschaften).  
**Bezug:** [Architekturstil](architecture/01_architekturstil.md), [Komponenten](architecture/02_komponenten.md), [Klassendiagramm](design/01_klassendiagramm.md), [Datenmodell](design/02_datenmodell.md), [UI-Entwurf](design/06_ui-entwurf.md).

## 1. Technik und Projektumfang

- **HTML5** für Struktur, **CSS3** für Gestaltung, **JavaScript** mit nativen ES-Modulen (`import`/`export`) für Verhalten.
- Kein Frontend-Framework (kein React, Angular oder Vue) im MVP. Ein **lokales Entwicklungswerkzeug** wie Vite ist *kein* Frontend-Framework und darf ausschließlich zum Starten statischer Dateien dienen.
- Node.js (aktuelle LTS-Version, laut `package.json` mindestens 22.13) für lokale Entwicklungswerkzeuge und automatisierte Tests; **kein externer Server** für Turnierdaten oder Berechnungen.
- Fachlogik, UI und Speicherung bleiben getrennt. Speicherung nur über den vereinbarten Repository-Vertrag; `localStorage` nicht direkt aus UI oder Domänenmodulen verwenden.
- Umfang: **ein gespeichertes Turnier**, 4–8 Teams, einmal jeder gegen jeden, Spielrunden, Ergebnisbearbeitung und Tabelle. Keine Anmeldung, keine Synchronisation, kein K.-o.-Modus.

## 2. Dateien und Namen

| Element | Konvention | Beispiel |
|---|---|---|
| Dateien und Ordner | klein, Bindestriche | `spielplan-generator.js` |
| Variablen und Funktionen | `camelCase`, aussagekräftig | `berechneTabelle()` |
| Klassen, sofern verwendet | `PascalCase` | `TurnierService` |
| Konstanten | `UPPER_SNAKE_CASE` | `MAX_TEAMS` |
| CSS-Klassen | `kebab-case` | `.spielplan-karte` |
| Tests | `*.test.js` | `tabellen-rechner.test.js` |

**Projektstruktur (Stand 03.12.2026):**

```text
src/
  index.html        Startseite
  styles.css        Gestaltung (Farbwerte aus dem UI-Entwurf)
  main.js           Startmodul: verbindet später die Schichten
  ui/               Oberfläche: Turnier-, Spielplan-, Tabellenansicht (#28–#30)
  app/              Anwendungssteuerung / TurnierService (#49)
  domain/           Fachlogik und Validierung (ab #24)
  storage/          Speicheradapter für localStorage (ab #27)
tests/
  unit/             Unit-Tests (*.test.js)
  integration/      Integrationstests (erster ab #27, weitere in Phase 5)
package.json        Skripte und Entwicklungswerkzeuge
package-lock.json   genaue installierte Paketversionen
vite.config.js      lokaler Entwicklungsserver
eslint.config.js    statische Codeprüfung
```

Gegenüber dem Entwurf vom 02.12. neu: `src/main.js` als Startmodul, damit die Schichten an genau einer Stelle verbunden werden und `app/` nur die Anwendungssteuerung enthält. Weitere Änderungen der Dateiaufteilung werden mit Klassendiagramm und Komponentenbeschreibung abgestimmt.

## 3. Funktionen, Dokumentation und Fehler

1. Kleine, verständliche Funktionen mit jeweils einer klaren Verantwortung; Geschäftsregeln nicht in HTML-Eventhandlern verstecken.
2. Öffentliche Modul-Funktionen mit **JSDoc** dokumentieren: Zweck, Parameter, Rückgabe und relevante Fehlerfälle. Kommentare erklären das **Warum**, nicht jeden offensichtlichen Befehl.
3. Eingaben an zentraler Stelle validieren; auch die Domänenlogik prüft ihre Vorbedingungen. UI-Prüfung alleine reicht nicht.
4. Nutzerfehler mit verständlichem Text anzeigen; technische Fehler nicht als Erfolg darstellen. Insbesondere einen fehlgeschlagenen Speichervorgang nicht als erfolgreich melden.
5. Benutzereingaben sicher als Text ausgeben (z. B. `textContent` statt ungeprüftem `innerHTML`).
6. Keine Zugangsdaten, personenbezogenen Interviewdaten oder fremde Schlüssel ins Repository aufnehmen.
7. Codeänderungen möglichst in kleinen, nachvollziehbaren Commits auf einem Feature-Branch durchführen und per Pull Request prüfen.

## 4. Verbindliche Fachregeln, die Tests absichern

- **Mannschaftsnamen:** Äußere Leerzeichen entfernen, leere Namen verhindern, doppelte Namen **ohne Beachtung der Groß-/Kleinschreibung** ablehnen; gewünschte Schreibweise anzeigen.
- **Spielplan:** Genau eine Begegnung je Team-Paar; `n × (n − 1) / 2` Spiele. Nach Erzeugung sind Mannschaftsänderungen gesperrt.
- **Runden:** Jede Mannschaft spielt höchstens einmal pro Runde. Bei ungerader Anzahl pausiert jeweils eine Mannschaft. „Runde“ ist **kein Kalenderdatum** und es werden keine Anstoßzeiten vorausgesetzt.
- **Ergebnisse:** Entweder beide Tore `null` (noch nicht gespielt) oder beide nichtnegative ganze Zahlen; kein gemischter Zustand.
- **Tabelle:** Sieg 3, Unentschieden 1, Niederlage 0 Punkte. Reihenfolge: Punkte → Tordifferenz → erzielte Tore. Gleiche Werte bedeuten gleichen Platz; bei zwei Erstplatzierten folgt Platz 3 (`1, 1, 3`). Innerhalb einer Gleichstandsgruppe alphabetisch anzeigen, ohne die Platznummer zu verändern.
- **Speicherung:** Ein aktives Turnier im JSON-Format mit `schemaVersion`. Ersetzen nur nach ausdrücklicher Bestätigung. Tabelle aus gespeicherten Spielen neu berechnen.

## 5. Qualitätssicherung und Abnahme

- Fachlogik unabhängig vom Browser-DOM testen. **Node.js-Bordmittel `node:test` / `node --test`** reichen zunächst für Unit-Tests aus.
- Tests zu Spielpaarungen, Rundeneinteilung, Tabellenrang, Eingabeprüfung und gespeichertem Zustand; besonders Grenzfälle 4 und 8 Teams sowie ungerade 5 Teams.
- ESLint als **einfaches Entwicklungswerkzeug** mit `eslint.config.js` (Flat Config). **Festgelegt am 03.12.2026:** die empfohlenen Standardregeln (`js.configs.recommended`), keine zusätzlichen Plugins. Weitere Regeln nur nach gemeinsamer Festlegung.
- Browserchecks für Chrome und Edge sowie Desktop-/Mobilbreite gemäß den gültigen NFRs.
- Jedes Testergebnis muss tatsächlich ausgeführt und dokumentiert werden. Ausgeführte Läufe stehen in [07_startweg.md §6](design/07_startweg.md#6-umsetzungsstand-in-phase-4-nachtrag-03122026) und später in `docs/testing/`.

## 6. Technische Festlegungen und Abgleich (Stand 03.12.2026)

| Festlegung im Standard | Tatsächliche Konfiguration | Abgleich |
|---|---|---|
| ES-Module, kein Framework | `"type": "module"` in `package.json`; keine Framework-Pakete | Erfüllt |
| Vite nur als lokales Werkzeug | `vite.config.js`: Ordner `src/`, `127.0.0.1:5173`, `strictPort` | Erfüllt |
| Tests mit `node:test`, Dateien `*.test.js` | `npm test` = `node --test "tests/**/*.test.js"` | Erfüllt |
| ESLint ohne unnötige Plugins | `npm run lint` = `eslint .`; nur `@eslint/js` und `globals` | Erfüllt |
| Keine externen Schriften, CDNs, Bilder | `src/index.html` lädt nur lokale Dateien (per Test geprüft) | Erfüllt |
| Keine Zugangsdaten im Repository | `.gitignore` schließt `node_modules/` und Build-Ausgaben aus; keine Schlüssel im Code | Erfüllt |

Die Befehle `npm install`, `npm run dev`, `npm test` und `npm run lint` wurden am 03.12.2026 vom Projektverantwortlichen unter Windows erfolgreich ausgeführt (Details: 07_startweg.md §6.1).

**KI-Nutzung:** Technische Vorschläge von Claude und ChatGPT sowie eigene Prüfung/Änderungen in `docs/05_ki-nutzung.md` fortlaufend dokumentieren.
