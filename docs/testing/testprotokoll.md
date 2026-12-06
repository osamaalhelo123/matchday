# MatchDay – Testprotokoll der ausgeführten Testläufe

**Stand:** 03.12.2026  
**Ablage:** `docs/testing/testprotokoll.md`  
**Zweck:** Hier stehen **nur tatsächlich ausgeführte** Testläufe mit Datum, Person, Umgebung und Code-Stand. Geplante Testfälle (TC-01 bis TC-20) stehen in der [Traceability-Matrix](../traceability.md). Testkonzept (#32) und Testbericht (#37) folgen in Phase 5.

## 1. Testumgebungen

| Kürzel | Wer | Umgebung |
|---|---|---|
| U-C | Claude (KI) | Linux-Arbeitsumgebung, Node.js 22; ohne Paketinstallation, daher kein `npm install`/`npm run dev` möglich |
| U-W | Projektverantwortlicher | Windows-PC, Git 2.56.1, Node.js v26.14.0, npm 11.21.3; Befehle als `npm.cmd …` |

## 2. Testläufe

| Nr. | Datum | Umgebung | Code-Stand (Branch `phase-4-implementierung`) | Befehl / Prüfung | Ergebnis | Issue |
|---|---|---|---|---|---|---|
| TL-01 | 03.12.2026 | U-C | `0b41020` | `npm test` | 5 von 5 bestanden | #23 |
| TL-02 | 03.12.2026 | U-W | `bc5a7b8` | `npm install` | Erfolgreich; 93 Pakete, 0 bekannte Sicherheitslücken; Warnung zu nicht freigegebenem `esbuild`-Installationsskript ohne Auswirkung auf den Start | #23 |
| TL-03 | 03.12.2026 | U-W | `bc5a7b8` | `npm run dev` | Vite v7.3.8; `http://127.0.0.1:5173/` erreichbar, Schwarz-Grün-Design und Meldung „JavaScript-Module wurden geladen.“ sichtbar | #23 |
| TL-04 | 03.12.2026 | U-W | `bc5a7b8` | `npm test` | 5 von 5 bestanden, 0 fehlgeschlagen | #23 |
| TL-05 | 03.12.2026 | U-W | `bc5a7b8` | `npm run lint` | Keine Fehler | #23 |
| TL-06 | 03.12.2026 | U-C | `8e2fdd0` | `npm test` | 54 von 54 bestanden | #24 |
| TL-07 | 03.12.2026 | U-C | `8e2fdd0` | Gegenprobe mit 11 absichtlich eingebauten Fehlern (Abschnitt 3) | Jeder Fehler von mindestens einem Test erkannt | #24 |
| TL-08 | 03.12.2026 | U-W | `8e2fdd0` (nach `git pull --ff-only origin phase-4-implementierung`) | `npm test` | 54 von 54 bestanden, 0 fehlgeschlagen | #24 |
| TL-09 | 03.12.2026 | U-W | `8e2fdd0` | `npm run lint` | Keine Fehler | #24 |
| TL-10 | 03.12.2026 | U-C | `dfe72fc` | `npm test` nach Umsetzung von D-05; Gegenproben G-12 bis G-14 | 60 von 60 bestanden; jede Gegenprobe erkannt | #49 (D-05) |
| TL-11 | 03.12.2026 | U-C | `341c41c` | `npm test`; Gegenproben G-15 bis G-22; Lint ersatzweise mit lokaler ESLint 10.1.0 | 86 von 86 bestanden; jede Gegenprobe erkannt; keine Lint-Befunde | #25 |
| TL-12 | 03.12.2026 | U-W | `5b3c727` (nach `git pull --ff-only origin phase-4-implementierung`) | `npm test`, `npm run lint` | 86 von 86 bestanden, 0 fehlgeschlagen; Lint erfolgreich ohne Fehlermeldung | #25, #49 (D-05) |
| TL-13 | 03.12.2026 | U-C | `abc0245` | `npm test`; Gegenproben G-23 bis G-33; Lint ersatzweise mit lokaler ESLint 10.1.0 | 114 von 114 bestanden; jede Gegenprobe erkannt; keine Lint-Befunde | #26 |
| TL-14 | 03.12.2026 | U-W | `38d9dc5` (nach `git pull --ff-only origin phase-4-implementierung`) | `npm test`, `npm run lint`; zusätzlich manuelle Tabellenausgabe mit `console.table` in PowerShell (Rot 2:1 gegen Gelb, Blau 1:1 gegen Gruen) | 114 von 114 bestanden, 0 fehlgeschlagen; Lint ohne Fehler. Tabelle wie erwartet: Rot Platz 1 (3 Punkte), Blau und Gruen gemeinsam Platz 2 (je 1 Punkt, Blau alphabetisch zuerst), Gelb Platz 4 (0 Punkte) | #26 |
| TL-15 | 03.12.2026 | U-C | `7666782` | `npm test`; Gegenproben G-34 bis G-46; Lint ersatzweise mit lokaler ESLint 10.1.0 | 157 von 157 bestanden (davon 3 Integrationstests); jede Gegenprobe erkannt; keine Lint-Befunde | #27 |
| TL-16 | 03.12.2026 | U-C, zusätzlich Chromium (Playwright, ohne Bildschirm) | `7666782` | `src/` über einen einfachen lokalen Server geladen; Adapter mit dem **echten** `localStorage`: Turnier speichern, Seite neu laden, laden; beschädigtes JSON; frisches Browserprofil | Leeres Profil → `null`; nach Neuladen identisches Turnier; beschädigte Daten → `SpeicherFehler` `DATEN_UNLESBAR`, Rohdaten unverändert; anderes Profil → `null`; keine Seitenfehler | #27 |
| TL-17 | 03.12.2026 | U-W | `1529c0f` | `npm test`, `npm run lint`; Browserprobe in der Entwicklerkonsole mit dem echten `localStorage` (`npm run dev`) | 157 von 157 bestanden, 0 Fehler; Lint ohne Fehler. Turnier „Freitagscup“ mit Mannschaft „Team Rot“ gespeichert, nach Neuladen wieder geladen, danach Speicher bereinigt | #27 |
| TL-18 | 06.12.2026 | U-C | `7cf802c` | `npm test`; Lint ersatzweise mit lokaler ESLint 10.1.0 | 191 von 191 bestanden (neu: 30 Tests TurnierService, 4 Tests Toreingabe); keine Lint-Befunde. Gegenproben für #49 und die Oberfläche sind für Phase 5 vorgesehen | #49, #28–#30 |
| TL-19 | 06.12.2026 | U-C, Chromium (Playwright, ohne Bildschirm) bei 1366 × 768 | `7cf802c` | `src/` über einen einfachen lokalen Server; kompletter Ablauf über die Oberfläche | Leerer Name abgewiesen; „Freitagscup“ angelegt; 4 Mannschaften („  Team Rot  “ bereinigt); „team rot“ als Duplikat abgewiesen; Umbenennen und Entfernen; Spielplan-Knopf bei 3 Mannschaften deaktiviert; mit 5 Mannschaften 5 Runden / 10 Spiele, „Spielfrei“ angezeigt, Teamknöpfe danach weg; leere und negative Toreingabe am Spiel gemeldet; 2:1 gespeichert (Anzeige nach rund 0,1 s); Korrektur 2:1 → 1:1 mit Tabelle 1, 1, 1, 1, 5; Ersetzen-Dialog: „Abbrechen“ behält „Freitagscup“, „Ersetzen“ legt „Hallencup“ an; nach Neuladen alle Daten da; kein horizontales Scrollen; beschädigte Daten → Warnung; keine Konsolenfehler, keine externen Anfragen | #28–#30, #49 |
| TL-20 | 06.12.2026 | U-W | `d81a82f` | `npm test`, `npm run lint`; manueller Gesamtablauf über `npm run dev` (Browser nicht protokolliert) | 191 von 191 bestanden, 0 Fehler; Lint fehlerfrei. Turnier mit 5 Mannschaften erstellt; doppelte Namen unabhängig von Groß-/Kleinschreibung abgelehnt; Spielplan mit 5 Runden und 10 Spielen; Ergebnisse gespeichert und korrigiert; Punkte, Siege, Unentschieden, Niederlagen, Tore und Tordifferenz korrekt; Punktgleichstand korrekt über die Tordifferenz aufgelöst; alle 10 Ergebnisse nach F5 vorhanden; Navigation und weitere Funktionen der Oberfläche geprüft | #28–#30, #49, #35 |

## 3. Gegenproben (absichtlich eingebaute Fehler)

Eine Gegenprobe zeigt, dass die Tests einen Fehler wirklich bemerken. Dazu baut Claude in einer **Kopie** des Codes gezielt einen Fehler ein, führt die Tests aus und verwirft die Kopie wieder. Im Repository bleibt der Code unverändert.

| Nr. | Datei | Eingebauter Fehler | Fehlgeschlagene Tests |
|---|---|---|---|
| G-01 | `domaenen-validierung.js` | Negative Tore erlaubt | 1 |
| G-02 | `domaenen-validierung.js` | Groß-/Kleinschreibung beim Duplikatvergleich beachtet | 4 |
| G-03 | `domaenen-validierung.js` | Leere Eingabe als 0 gewertet | 4 |
| G-04 | `domaenen-validierung.js` | Umbenannte Mannschaft blockiert sich selbst | 1 |
| G-05 | `domaenen-validierung.js` | 9 Mannschaften für den Spielplan erlaubt | 1 |
| G-06 | `domaenen-validierung.js` | Keine Teamsperre nach Spielplanerstellung | 2 |
| G-07 | `fachobjekte.js` | `setzeEndstand` verändert das ursprüngliche Spiel | 2 |
| G-08 | `fachobjekte.js` | 0:0 gilt als nicht gewertet | 1 |
| G-09 | `fachobjekte.js` | Mannschaft darf gegen sich selbst spielen | 1 |
| G-10 | `fachobjekte.js` | Runde 0 erlaubt | 1 |
| G-11 | `fachobjekte.js` | Endstand wird nicht geprüft | 1 |
| G-12 | `domaenen-validierung.js` | Neunte Mannschaft beim Hinzufügen erlaubt | 3 |
| G-13 | `fachobjekte.js` | `erstelleMannschaft` prüft die Obergrenze nicht | 1 |
| G-14 | `domaenen-validierung.js` | Schon ab 4 Mannschaften keine weitere erlaubt | 2 |
| G-15 | `spielplan-generator.js` | Auch die feste erste Position rotiert mit (ungültiger Spielplan) | 23 |
| G-16 | `spielplan-generator.js` | Wie G-15 und zusätzlich Selbstprüfung `pruefeSpielplan` entfernt | 10 |
| G-17 | `spielplan-generator.js` | Rotation in Gegenrichtung (gültig, aber anders als das Beispiel in `datenmodell.md` §3) | 1 |
| G-18 | `spielplan-generator.js` | Freilos wird nicht übersprungen | 8 |
| G-19 | `spielplan-generator.js` | Letzte Runde fehlt | 23 |
| G-20 | `spielplan-generator.js` | `pruefeSpielplan` erkennt doppelte Paarungen nicht | 1 |
| G-21 | `spielplan-generator.js` | `pruefeSpielplan` erkennt Mehrfachspiele in einer Runde nicht | 1 |
| G-22 | `spielplan-generator.js` | Mannschaftsanzahl wird vor dem Erzeugen nicht geprüft | 2 |
| G-23 | `tabellen-rechner.js` | Unentschieden gibt 3 Punkte | 4 |
| G-24 | `tabellen-rechner.js` | Ungewertete Spiele werden mitgezählt | 2 |
| G-25 | `tabellen-rechner.js` | Erzielte Tore vor Tordifferenz sortiert | 2 |
| G-26 | `tabellen-rechner.js` | Weniger Gegentore statt mehr erzielte Tore als drittes Kriterium | 1 |
| G-27 | `tabellen-rechner.js` | „Dichte“ Ränge 1, 1, 2 statt Wettbewerbsrang 1, 1, 3 | 3 |
| G-28 | `tabellen-rechner.js` | Alphabet nach Zeichencode statt deutscher Sortierung (Ä hinter Z) | 1 |
| G-29 | `tabellen-rechner.js` | Keine alphabetische Anzeige im Gleichstand | 2 |
| G-30 | `tabellen-rechner.js` | Tordifferenz falsch herum (GT − T) | 6 |
| G-31 | `tabellen-rechner.js` | Spiel aus Sicht der Gastmannschaft mit vertauschten Toren gewertet | 12 |
| G-32 | `tabellen-rechner.js` | Halb eingetragener Endstand wird nicht gesondert erkannt | 1 |
| G-33 | `tabellen-rechner.js` | Ungültiger gespeicherter Endstand wird ignoriert | 1 |
| G-34 | `local-storage-adapter.js` | Unlesbares JSON wird still als „kein Turnier“ behandelt | 3 |
| G-35 | `local-storage-adapter.js` | Schema-Version wird nicht geprüft | 3 |
| G-36 | `local-storage-adapter.js` | Struktur wird beim Laden nicht geprüft | 1 |
| G-37 | `local-storage-adapter.js` | Beschädigte Daten werden beim Laden überschrieben | 2 |
| G-38 | `local-storage-adapter.js` | Schreibfehler wird verschluckt (falscher Erfolg) | 2 |
| G-39 | `local-storage-adapter.js` | Struktur wird vor dem Speichern nicht geprüft | 1 |
| G-40 | `local-storage-adapter.js` | Anderer Speicherschlüssel | 2 |
| G-41 | `local-storage-adapter.js` | Fehlender Browser-Speicher wird nicht abgefangen | 1 |
| G-42 | `turnier-struktur.js` | Halb eingetragener Endstand gilt als gültig | 3 |
| G-43 | `turnier-struktur.js` | Spiele in der Vorbereitung erlaubt | 1 |
| G-44 | `turnier-struktur.js` | Mehr als 8 Mannschaften erlaubt | 1 |
| G-45 | `turnier-struktur.js` | Verweis auf unbekannte Mannschaft erlaubt | 1 |
| G-46 | `turnier-repository.js` | Vertragsprüfung übersieht fehlendes `speichern` | 1 |
