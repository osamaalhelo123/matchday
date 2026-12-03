# MatchDay – Coding-Standard (Phase 3)

**Stand:** 02.12.2026  
**Status:** Vorschlag zur Freigabe vor Implementierungsbeginn  
**Gilt für:** MatchDay, MVP mit einer lokalen Jeder-gegen-jeden-Liga (4–8 Mannschaften).  
**Bezug:** [Architekturstil](architecture/architekturstil.md), [Komponenten](architecture/komponenten.md), [Klassendiagramm](design/klassendiagramm.md), [Datenmodell](design/datenmodell.md), [UI-Entwurf](design/ui-entwurf.md).

## 1. Technik und Projektumfang

- **HTML5** für Struktur, **CSS3** für Gestaltung, **JavaScript** mit nativen ES-Modulen (`import`/`export`) für Verhalten.
- Kein Frontend-Framework (kein React, Angular oder Vue) im MVP. Ein **lokales Entwicklungswerkzeug** wie Vite ist *kein* Frontend-Framework und darf ausschließlich zum Starten statischer Dateien dienen.
- Node.js (aktuelle LTS-Version) für lokale Entwicklungswerkzeuge und automatisierte Tests; **kein externer Server** für Turnierdaten oder Berechnungen.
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

**Geplante Struktur (noch nicht angelegt bzw. implementiert):**

```text
src/
  index.html
  styles.css
  ui/
  app/
  domain/
  storage/
tests/
  unit/
  integration/
package.json
```

Die genaue Dateiaufteilung darf Claude in Phase 4 vorschlagen. Änderungen müssen mit Klassendiagramm und Komponentenbeschreibung abgestimmt werden.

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
- ESLint als **einfaches Entwicklungswerkzeug** mit aktueller `eslint.config.js`; Regeln vor Implementierung gemeinsam festlegen, keine unnötigen Plugins.
- Browserchecks für Chrome und Edge sowie Desktop-/Mobilbreite gemäß den gültigen NFRs.
- Jedes Testergebnis muss tatsächlich ausgeführt und dokumentiert werden; **derzeit sind keine Tests erfolgt**.

## 6. Offene technische Festlegungen

Die Installation und die konkreten Skripte (`npm run dev`, `npm test`, `npm run lint`) erfolgen **erst in Phase 4 mit Claude**. Dieser Standard beschreibt die gewünschte Arbeitsweise und behauptet weder vorhandene Programme noch erfolgreiche Start- oder Testergebnisse.

**Nachtrag 03.12.2026 (Issue #23):** Die drei Skripte sind in `package.json` angelegt. Vorschlag für ESLint: nur die empfohlenen Grundregeln (`js.configs.recommended`), keine Plugins; weitere Regeln erst nach gemeinsamer Festlegung. Der Prüfstand der Befehle steht in [startweg.md §6](design/startweg.md#6-umsetzungsstand-in-phase-4-nachtrag-03122026).

**KI-Nutzung:** Technische Vorschläge von Claude und ChatGPT sowie eigene Prüfung/Änderungen in `docs/ki-nutzung.md` fortlaufend dokumentieren.
