# MatchDay – Testprotokoll der ausgeführten Testläufe

**Stand:** 10.12.2026  
**Ablage:** `docs/testing/02_testprotokoll.md`  
**Zweck:** Hier stehen **nur tatsächlich ausgeführte** Testläufe mit Datum, Person, Umgebung und Code-Stand. Geplante Testfälle (TC-01 bis TC-20) stehen in der [Traceability-Matrix](../03_traceability.md). Testebenen, Werkzeuge und erwartete Ergebnisse stehen im [Testkonzept](01_testkonzept.md) (#32); der Testbericht (#37) folgt.

## 1. Testumgebungen

| Kürzel | Wer | Umgebung |
|---|---|---|
| U-C | Claude (KI) | Linux-Arbeitsumgebung, Node.js 22; ohne Paketinstallation, daher kein `npm install`/`npm run dev` möglich. Für Browserprüfungen ein vorinstalliertes Playwright 1.63.0 mit Chromium 153.0.8010.12 (ohne Bildschirm; Version am 07.12. abgefragt, dieselbe Installation wie bei TL-19 bis TL-25); `src/` wird dann über einen einfachen lokalen Server (`python3 -m http.server`) ausgeliefert |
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
| TL-19 | 06.12.2026 | U-C, Chromium (Playwright, ohne Bildschirm) bei 1366 × 768 | `7cf802c` | `src/` über einen einfachen lokalen Server; kompletter Ablauf über die Oberfläche | Leerer Name abgewiesen; „Freitagscup“ angelegt; 4 Mannschaften („  Team Rot  “ bereinigt); „team rot“ als Duplikat abgewiesen; Umbenennen und Entfernen; Spielplan-Knopf bei 3 Mannschaften deaktiviert; mit 5 Mannschaften 5 Runden / 10 Spiele, „Spielfrei“ angezeigt, Teamknöpfe danach weg; leere und negative Toreingabe am Spiel gemeldet; 2:1 gespeichert (Anzeige nach rund 0,1 s); Korrektur 2:1 → 1:1 mit Tabelle 1, 1, 1, 1, 5; Ersetzen-Dialog: „Abbrechen“ behält „Freitagscup“, „Ersetzen“ legt „Hallencup“ an; nach Neuladen alle Daten da; kein horizontales Scrollen; beschädigte Daten → Warnung; keine Konsolenfehler, keine externen Anfragen. **Nachtrag 06.12.:** Die Aussage „negative Toreingabe gemeldet“ war falsch: Der Lauf prüfte ohne Assertions, die angezeigte Meldung stammte noch vom vorherigen leeren Versuch (Befund F-01, §4) | #28–#30, #49 |
| TL-20 | 06.12.2026 | U-W | `d81a82f` | `npm test`, `npm run lint`; manueller Gesamtablauf über `npm run dev` (Browser nicht protokolliert) | 191 von 191 bestanden, 0 Fehler; Lint fehlerfrei. Turnier mit 5 Mannschaften erstellt; doppelte Namen unabhängig von Groß-/Kleinschreibung abgelehnt; Spielplan mit 5 Runden und 10 Spielen; Ergebnisse gespeichert und korrigiert; Punkte, Siege, Unentschieden, Niederlagen, Tore und Tordifferenz korrekt; Punktgleichstand korrekt über die Tordifferenz aufgelöst; alle 10 Ergebnisse nach F5 vorhanden; Navigation und weitere Funktionen der Oberfläche geprüft | #28–#30, #49, #35 |
| TL-21 | 06.12.2026 | U-C | `80785dc` | Gegenproben G-47 bis G-59 am TurnierService (§3) mit `npm test` | Jeder der 13 eingebauten Fehler von mindestens einem Test erkannt; ohne eingebauten Fehler 191 von 191 bestanden | #33, #49 |
| TL-22 | 06.12.2026 | U-C | `114090c` | `npm test` mit neuem Integrationstest `tests/integration/turnier-ablauf.test.js`; Lint ersatzweise mit lokaler ESLint 10.1.0 | 199 von 199 bestanden (davon 11 Integrationstests); keine Lint-Befunde | #34 |
| TL-23 | 06.12.2026 | U-C, Chromium (Playwright) bei 1366 × 768 | `8c5d0f5` | Erster Lauf des automatisierten Browser-Systemtests `tests/system/browser-systemtest.mjs` (19 Testfälle mit Assertions) | 18 von 19 bestanden. **TC-08 fehlgeschlagen:** Nach „−1“ erscheint keine Meldung der App → Befund F-01 (§4). Ein Lauf davor mit noch fehlerhaftem Testskript (Ergebnis zu früh gelesen, bevor der Ersetzen-Dialog sein Schließen gemeldet hatte) ist nicht gezählt; das Skript wurde vor dem Commit korrigiert | #35 |
| TL-24 | 06.12.2026 | U-C, Chromium (Playwright) bei 1366 × 768 | `6eac41a` | Nach Korrektur von F-01: Browser-Systemtest; `npm test`; Lint ersatzweise mit lokaler ESLint 10.1.0 (jetzt einschließlich `tests/system/`) | Browser-Systemtest 19 von 19 bestanden (TC-01 bis TC-19 und „Gesamt“: keine Konsolenfehler, keine externen Anfragen). TC-19: Klick auf „Speichern“ bis aktualisierte Tabelle bei 8 Mannschaften und 28 Ergebnissen Median 1 ms, Maximum 3 ms (Grenze 2 s). `npm test` 199 von 199; keine Lint-Befunde | #35, #29 |
| TL-25 | 06.12.2026 | U-C, Chromium (Playwright) | `6eac41a` | Gegenproben G-60 bis G-71 an der Oberfläche (§3) mit dem Browser-Systemtest | Jeder der 12 eingebauten Fehler von mindestens einem Testfall erkannt; ohne eingebauten Fehler 19 von 19 bestanden | #35 |
| TL-26 | 07.12.2026 | U-W | `30061ff` | `npm test`, `npm run lint` | 199 von 199 bestanden; ESLint fehlerfrei | #33, #34, #35 |
| TL-27 | 07.12.2026 | U-W (Browser nicht angegeben) | `30061ff`¹ | Nachprüfung Befund F-01: Toreingabe `-1` und `1,5` mit „Speichern“ | Beide Eingaben abgelehnt; die Fehlermeldung erscheint direkt am Spiel | #29, #35 |
| TL-28 | 07.12.2026 | U-W, Microsoft Edge bei 1366 × 768 | `30061ff`¹ | TC-18 (NFR-01) in Edge, Ablauf mit **5** Mannschaften statt der vorgegebenen 4 (Abweichung A-01, §5) | Erfolgreich: Navigation, Ergebnisänderung, Tabelle, Neuladen. Nicht protokolliert: Edge-Version, Zoomstufe, Umbenennen und Entfernen von Mannschaften | #35 |
| TL-29 | 07.12.2026 | U-W, Testperson ohne vorherige MatchDay-Erfahrung | `30061ff`¹ | TC-20 (NFR-03): drei Ergebniseingaben mit Stoppuhr | 29 s, 19 s, 16 s – **3 von 3** unter dem Grenzwert von 60 s; die Bedienung wurde mit jedem Versuch schneller. Nicht protokolliert: Dauer der Einweisung, Browser. **Nachtrag 07.12.:** Die Einweisungsdauer wurde nicht separat gemessen | #35 |
| TL-30 | 07.12.2026 | U-C | `c1c975a` | `npm test` nach Verschärfung des Integrationstests für AK-09-05 (#36); Lint ersatzweise mit lokaler ESLint 10.1.0 | 199 von 199 bestanden; keine Lint-Befunde | #36 |
| TL-31 | 07.12.2026 | U-C | `c1c975a` | Testabdeckung: `node --test --experimental-test-coverage --test-coverage-include="src/**" "tests/**/*.test.js"` (Node.js 22.23.4) | Von `npm test` erreichte Dateien in `src/` (Domäne, Speicher, Service, `ui/eingabe.js`): Zeilen 98,61 %, Zweige 96,47 %, Funktionen 98,55 %. Nicht erreichte Zeilen nur in Schutzabfragen (Details im Testbericht §5). Die Oberfläche (`src/ui/`, `main.js`) läuft nicht unter Node.js und wird über den Browser-Systemtest geprüft | #37 |
| TL-32 | 07.12.2026 | U-W, Windows 11; Google Chrome 158.0.8127.108 (64-Bit) und Microsoft Edge 158.0.4370.61 | `6eac41a`² | TC-18 (NFR-01) in Chrome und Edge; Edge bei 1366 × 768 mit 5 Mannschaften (Abweichung A-01) | Gemeldet: in Chrome und Edge erfolgreich getestet; Mannschaft umbenennen und entfernen, Navigation, Ergebnisse, Tabelle und Neuladen funktionieren (ohne Trennung nach Browser). Nicht angegeben: Fenstergröße und Mannschaftsanzahl in Chrome, Zoomstufe in beiden Browsern | #35 |
| TL-33 | 09.12.2026 (Angabe) | U-W, Windows 11; Chrome 158.0.8127.108 und Edge 158.0.4370.61 | `6eac41a`² | Ergänzende Angabe des Projektverantwortlichen zu TL-28/TL-32: Die Browserprüfungen in Chrome und Edge liefen **mit Gerätesimulation der Entwicklertools bei 1366 × 768** und mit Funktionsprüfungen. Kein neuer Testlauf | Damit ist 1366 × 768 auch für Chrome belegt, und zwar als simulierte Ansicht, nicht als echte Fenstergröße. Nicht ausdrücklich angegeben: Zoomstufe 100 %, Datum der Gerätesimulation (vermutlich 07.12.) | #35 |
| TL-34 | 09.12.2026 | U-C, Chromium 153 (Playwright) bei 1366 × 768 | `a2a5943` | Abschlussprüfung nach Nummerierung der Dokumente: `npm test`; Lint ersatzweise mit lokaler ESLint 10.1.0; Browser-Systemtest; Linkprüfung aller relativen Links in Markdown-Dateien | 199 von 199 bestanden; keine Lint-Befunde; Browser-Systemtest 19 von 19 (TC-19 Maximum 2 ms); 267 relative Links, 0 fehlerhaft (Stand nach den Dokumentänderungen vom 09.12.) | #45 |
| TL-35 | 10.12.2026 | U-W, Windows (`npm.cmd`); Browser nicht angegeben | Branch `phase-7-abschluss`³ | Frischer Klon des Branches; `npm.cmd install`, `npm.cmd test`, `npm.cmd run lint`, `npm.cmd run dev`; App im Browser gestartet und geprüft | Laut Projektverantwortlichem alles erfolgreich und ohne Fehler. Nicht angegeben: Anzahl der Tests, genauer Commit, Browser und einzelne Prüfschritte | #45 |

¹ Code-Stand abgeleitet: Der Branch `phase-4-implementierung` stand vom 06.12. abends bis zu diesen Prüfungen unverändert auf `30061ff`; der Projektverantwortliche hat den Stand für TL-26 ausdrücklich genannt.

² Anwendungscode-Stand: `src/` ist seit `6eac41a` unverändert (danach nur Tests und Dokumente); welcher spätere Commit ausgecheckt war, ist nicht angegeben.

³ Welcher Commit des Branches geklont wurde, ist nicht angegeben. Anwendungscode und Tests sind seit `a2a5943` unverändert; danach wurden nur Dokumente geändert.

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
| G-17 | `spielplan-generator.js` | Rotation in Gegenrichtung (gültig, aber anders als das Beispiel in `02_datenmodell.md` §3) | 1 |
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
| G-47 | `turnier-service.js` | Zustand wird vor dem Speichern übernommen (bei Speicherfehler bliebe er trotzdem) | 2 |
| G-48 | `turnier-service.js` | Ersetzen ohne Bestätigung erlaubt | 2 |
| G-49 | `turnier-service.js` | Beschädigte gespeicherte Daten ohne Bestätigung ersetzbar | 1 |
| G-50 | `turnier-service.js` | Keine Teamsperre beim Hinzufügen nach dem Spielplan | 1 |
| G-51 | `turnier-service.js` | Jede neue Mannschaft erhält die ID `team-1` | 16 |
| G-52 | `turnier-service.js` | `zustandLesen` liefert das interne Objekt statt einer Kopie | 1 |
| G-53 | `turnier-service.js` | Keine fachliche Prüfung der geladenen Daten | 2 |
| G-54 | `turnier-service.js` | Zweiter Spielplan erlaubt | 1 |
| G-55 | `turnier-service.js` | Ergebnis ohne Spielplan zugelassen | 1 |
| G-56 | `turnier-service.js` | Turniername erst nach der Ersetzen-Frage geprüft | 1 |
| G-57 | `turnier-service.js` | Ladefehler bleibt nach dem neuen Turnier bestehen | 1 |
| G-58 | `turnier-service.js` | Tabelle im Zustand ohne die Ergebnisse berechnet | 2 |
| G-59 | `turnier-service.js` | Speicherfehler beim Laden wird nicht abgefangen | 3 |

**Ab G-60: Oberfläche.** Der Fehler wird in eine Kopie von `src/` eingebaut, die Kopie über einen lokalen Server ausgeliefert und der Browser-Systemtest dagegen ausgeführt. Gezählt werden die fehlgeschlagenen **Testfälle** des Systemtests (TL-25).

| Nr. | Datei | Eingebauter Fehler | Fehlgeschlagene Testfälle |
|---|---|---|---|
| G-60 | `ui/eingabe.js` | Leeres Torfeld wird als 0 gelesen | 1 (TC-08) |
| G-61 | `ui/turnier-ansicht.js` | Ersetzen ohne Rückfrage (Dialog übersprungen) | 2 (TC-01, TC-14) |
| G-62 | `ui/spielplan-ansicht.js` | Nach gespeichertem Ergebnis kein Neuzeichnen der Ansichten | 7 (TC-08, TC-09, TC-10/11/12, TC-12, TC-13, TC-17, TC-19) |
| G-63 | `ui/tabellen-ansicht.js` | Spalten S und N vertauscht | 5 (TC-09, TC-10/11/12, TC-13, TC-14, TC-17) |
| G-64 | `ui/turnier-ansicht.js` | Teamknöpfe auch nach dem Spielplan sichtbar | 1 (TC-15) |
| G-65 | `ui/turnier-ansicht.js` | Spielplan-Knopf schon bei 3 Mannschaften aktiv | 1 (TC-05) |
| G-66 | `ui/spielplan-ansicht.js` | Rundenwahl ohne Wirkung (immer Runde 1) | 8 (TC-06, TC-07, TC-09, TC-10/11/12, TC-13, TC-14, TC-17, TC-19) |
| G-67 | `ui/tabellen-ansicht.js` | Tordifferenz ohne Vorzeichen | 5 (TC-09, TC-10/11/12, TC-13, TC-14, TC-17) |
| G-68 | `main.js` | Oberfläche schreibt in eine Speicher-Attrappe statt in `localStorage` | 5 (TC-01, TC-04, TC-08, TC-14, TC-17) |
| G-69 | `ui/dom.js` | Fehlermeldungen werden leer angezeigt | 4 (TC-01, TC-02, TC-03, TC-08) |
| G-70 | `ui/tabellen-ansicht.js` | Tabelle alphabetisch statt nach Rang sortiert | 3 (TC-10/11/12, TC-13, TC-14) |
| G-71 | `ui/spielplan-ansicht.js` | Korrektur von F-01 rückgängig gemacht (`novalidate` entfernt) | 1 (TC-08) |

## 4. Befunde

Hier stehen Fehler der App, die beim Testen gefunden wurden. Fehler im Testcode selbst werden beim jeweiligen Testlauf erwähnt, aber nicht als Befund gezählt.

| Nr. | Gefunden | Beschreibung | Ursache | Korrektur | Nachweis |
|---|---|---|---|---|---|
| F-01 | 06.12.2026, TL-23 (U-C) | Bei „−1“ oder „1,5“ im Torfeld und Klick auf „Speichern“ erschien nicht die Meldung der App („Bitte gib für beide Mannschaften eine ganze Zahl ab 0 ein.“), sondern nur eine kurze Blase des Browsers. Gespeichert wurde nichts; die feste Meldung am Spiel aus REQ-08 und UC-10 fehlte aber. Zusätzlich geprüft am Stand `8c5d0f5`: Nach „−1“ wurde das Formular gar nicht abgeschickt (0 submit-Ereignisse, Browser meldet „Value must be greater than or equal to 0.“) | Die Torfelder haben `min="0"` und `step="1"`; die eingebaute Formularprüfung des Browsers blockierte das Absenden, bevor die App prüfen konnte | `6eac41a`: Ergebnisformular mit `novalidate`, damit immer die App prüft | TC-08 im Browser-Systemtest: vorher fehlgeschlagen (TL-23), danach bestanden (TL-24); Gegenprobe G-71; vom Projektverantwortlichen unter Windows bestätigt (TL-27) |

## 5. Abweichungen von der Testvorgabe

| Nr. | Testlauf | Vorgabe | Tatsächlich | Bewertung |
|---|---|---|---|---|
| A-01 | TL-28, TL-32 (TC-18, Edge) | NFR-01: kompletter Turnierablauf mit **4** Mannschaften | Ablauf mit **5** Mannschaften | Unkritisch für die Darstellung: Mit 5 Mannschaften gibt es mehr Zeilen, mehr Runden und zusätzlich den Hinweis auf die spielfreie Mannschaft, die Seite ist also eher stärker gefüllt. Die Anzahl ändert nichts an den geprüften Bedienelementen. Bei 8 Mannschaften wurde die Breite in Chromium automatisiert geprüft (TL-24, TC-18) |
