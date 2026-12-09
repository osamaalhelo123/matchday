# MatchDay – Testkonzept

**Stand:** 06.12.2026  
**Issue:** #32 (Phase 5 – Tests)  
**Ablage:** `docs/testing/01_testkonzept.md`

Dieses Dokument legt fest, **wie** MatchDay getestet wird: Testebenen, Werkzeuge, Strategie, Testfälle mit erwarteten Ergebnissen und Abschlusskriterien. **Was tatsächlich ausgeführt wurde** (Datum, Umgebung, Commit, Ergebnis), steht nur im [Testprotokoll](02_testprotokoll.md). Welche Anforderung von welchem Testfall geprüft wird, steht in der [Traceability-Matrix](../03_traceability.md) §2, §3 und §10.

## 1. Testgegenstand und Ziel

Getestet wird die Web-App im Ordner `src/` mit allen vier Schichten aus ADR-01: Oberfläche (`src/ui/`, `src/main.js`), Anwendungssteuerung (`src/app/turnier-service.js`), Domäne (`src/domain/`) und Speicher (`src/storage/`). Ziel ist der Nachweis, dass die Anforderungen REQ-01 bis REQ-17 und NFR-01 bis NFR-03 erfüllt sind und dass die Tests Fehler auch wirklich bemerken (Gegenproben, Abschnitt 5).

Nicht getestet werden Dritt-Software (Vite, ESLint, Browser selbst) und Funktionen außerhalb des Umfangs (z. B. mehrere Turniere, K.-o.-Runden; siehe `CR-01`).

## 2. Testebenen

| Ebene | Was wird geprüft? | Ablage | Werkzeug | Ausführung |
|---|---|---|---|---|
| **Statische Prüfung** | Code-Stil und typische Fehler (z. B. unbenutzte Variablen, unbekannte Namen) | `eslint.config.js` | ESLint 10, nur empfohlene Regeln | `npm run lint` |
| **Unit-Tests** | Einzelne Module ohne Browser: Validierung, Fachobjekte, Spielplan, Tabelle, Speicher-Adapter (mit Test-Speicher), TurnierService (mit Repository-Attrappe), Toreingabe | `tests/unit/` | `node:test`, `node:assert` | `npm test` |
| **Integrationstests** | Mehrere echte Module zusammen ohne Oberfläche: Domäne + Speicher; Service + Domäne + Speicher-Adapter auf einer Speicher-Attrappe; Neuladen = neue Instanzen auf demselben Speicher | `tests/integration/` | `node:test` | `npm test` |
| **Systemtests (automatisiert)** | Die laufende App im Browser, bedient über die Oberfläche wie von einem Menschen; Prüfung der sichtbaren Ergebnisse mit Assertions | `tests/system/browser-systemtest.mjs` | Playwright mit Chromium, Fenster 1366 × 768 | App starten, dann `node tests/system/browser-systemtest.mjs` (Abschnitt 4) |
| **Systemtests (manuell)** | Gesamtablauf durch den Projektverantwortlichen unter Windows; Edge-Prüfung (TC-18) | – | Browser unter Windows | Ablauf nach Abschnitt 6, Ergebnis ins Testprotokoll |
| **Akzeptanztest** | Bedienbarkeit mit einer Testperson (TC-20, NFR-03) | – | Stoppuhr | Drei Versuche, Ergebnis ins Testprotokoll |

Die Ebenen bauen aufeinander auf: Viele schnelle Unit-Tests prüfen die Regeln im Detail, wenige Integrations- und Systemtests prüfen das Zusammenspiel. Ein Fehler soll auf der niedrigsten Ebene auffallen, auf der er entstehen kann.

## 3. Teststrategie

1. **Testfallermittlung aus den Anforderungen.** Jeder Testfall `TC-xx` gehört zu genau einer Anforderung (Traceability §2/§3). Erwartete Ergebnisse stammen aus den Akzeptanzkriterien, den Use Cases und den Entscheidungen D-01 bis D-05.
2. **Äquivalenzklassen und Grenzwerte.** Mannschaftsanzahl 3 / 4 / 8 / 9; Toreingabe 0 (gültig) sowie −1, 1,5 und leer (ungültig); Teamnamen mit Rand-Leerzeichen und anderer Groß-/Kleinschreibung; Gleichstand in Punkten, Tordifferenz und Toren.
3. **Fehlerfälle gezielt.** Speicher voll beim Schreiben, beschädigtes JSON, unbekannte Schema-Version, falsche Struktur, fachlich widersprüchliche Daten, Ersetzen ohne Bestätigung.
4. **Feste Testdaten.** Für den Gesamtablauf wird überall dasselbe Turnier mit 5 Mannschaften und 10 Endständen verwendet (Integrationstest, Browser-Systemtest, Abschnitt 6). Es enthält zwei Punktgleichstände, die über die Tordifferenz aufgelöst werden.
5. **Regression.** Nach jeder Code-Änderung laufen `npm test` und `npm run lint` gesammelt; nach Änderungen an der Oberfläche zusätzlich der Browser-Systemtest. Einzelne Tests werden nicht von Hand wiederholt.
6. **Getrennte Umgebungen.** U-C (Claude) und U-W (Projektverantwortlicher, Windows) werden im Testprotokoll immer getrennt ausgewiesen. Ein Ergebnis gilt nur für die Umgebung, in der es tatsächlich ausgeführt wurde.

## 4. Ausführung

| Was | Befehl | Voraussetzung |
|---|---|---|
| Lint | `npm run lint` (Windows: `npm.cmd run lint`) | `npm install` |
| Unit- und Integrationstests | `npm test` (Windows: `npm.cmd test`) | Node.js ≥ 22.13 |
| Browser-Systemtest | Terminal 1: `npm run dev`; Terminal 2: `node tests/system/browser-systemtest.mjs` | Playwright mit Chromium, einmalig `npm install --no-save playwright` und `npx playwright install chromium` |

Der Browser-Systemtest gehört bewusst nicht zu `npm test`, weil er eine laufende App und einen Browser braucht. Er liest die Adresse aus `MATCHDAY_URL` (Standard `http://127.0.0.1:5173/`). Jeder Testfall startet in einem frischen Browser-Kontext mit leerem Speicher; Anfragen an fremde Server werden blockiert und gezählt. Das Skript gibt je Testfall `ok` oder `FEHLER` aus und endet mit Exit-Code 1, wenn ein Fall fehlschlägt.

## 5. Gegenproben (Mutationstests)

Eine Gegenprobe zeigt, dass ein Test einen Fehler wirklich bemerkt: In einer **Kopie** des Codes wird gezielt ein Fehler eingebaut, die Tests laufen, die Kopie wird verworfen. Erwartet wird, dass mindestens ein Test fehlschlägt. Für Domäne, Speicher und Service zählen die fehlgeschlagenen Tests von `npm test`, für die Oberfläche die fehlgeschlagenen Testfälle des Browser-Systemtests. Wird ein Fehler nicht bemerkt, wird ein Test ergänzt. Alle Gegenproben stehen mit ID `G-xx` im Testprotokoll §3.

## 6. Testfälle und erwartete Ergebnisse

„Automatisiert“ nennt die Testdateien bzw. den Testfall im Browser-Systemtest (BST). Der Prüfgegenstand je Testfall steht in Traceability §2/§3; hier nur das erwartete Ergebnis.

| TC | Erwartetes Ergebnis | Automatisiert |
|---|---|---|
| TC-01 | Leerer Name → Meldung, kein Turnier; Name wird getrimmt; bei vorhandenem Turnier erst Rückfrage; „Abbrechen“ lässt alles unverändert, „Ersetzen“ legt `turnier-002` ohne Mannschaften an | `turnier-service.test.js`, `turnier-ablauf.test.js`, BST TC-01 |
| TC-02 | „  Team Rot  “ → „Team Rot“; „team ROT“ und leerer Name abgewiesen, Liste unverändert | `domaenen-validierung.test.js`, `turnier-service.test.js`, `turnier-ablauf.test.js`, BST TC-02 |
| TC-03 | Umbenennen behält die ID; Name einer anderen Mannschaft wird abgewiesen | `domaenen-validierung.test.js`, `turnier-service.test.js`, BST TC-03 |
| TC-04 | Entfernte Mannschaft fehlt auch nach dem Neuladen | `turnier-service.test.js`, BST TC-04 |
| TC-05 | Spielplan erst ab 4 Mannschaften; die neunte ist nicht hinzufügbar | `domaenen-validierung.test.js`, `spielplan-generator.test.js`, `turnier-service.test.js`, BST TC-05 |
| TC-06 | 4 → 6 Spiele / 3 Runden; 5 → 10 / 5 mit je einer spielfreien Mannschaft; 8 → 28 / 7; jede Paarung genau einmal, niemand doppelt je Runde | `spielplan-generator.test.js`, BST TC-06 |
| TC-07 | Ein Reiter je Runde; der gewählte Reiter zeigt nur die Spiele dieser Runde | BST TC-07 |
| TC-08 | 0:0 wird gespeichert; −1, 1,5 und leer werden mit „Bitte gib für beide Mannschaften eine ganze Zahl ab 0 ein.“ am Spiel abgewiesen, nichts gespeichert | `domaenen-validierung.test.js`, `eingabe.test.js`, `turnier-service.test.js`, BST TC-08 |
| TC-09 | 2:1 → 1:1 ersetzt den Endstand; beide Teams 1 Punkt, Tabelle neu berechnet | `fachobjekte.test.js`, `tabellen-rechner.test.js`, `turnier-service.test.js`, BST TC-09 |
| TC-10 | Sieg 3, Unentschieden 1, Niederlage 0 Punkte; Spiele ohne Ergebnis zählen nicht | `tabellen-rechner.test.js`, `turnier-ablauf.test.js`, BST TC-10/11/12 |
| TC-11 | Spalten Platz, Mannschaft, SP, S, U, N, T, GT, TD, PKT mit den Werten aus Abschnitt 7 | `tabellen-rechner.test.js`, `turnier-ablauf.test.js`, BST TC-10/11/12 |
| TC-12 | Reihenfolge Punkte → TD → Tore; Wettbewerbsrang (z. B. 1, 2, 2, 4); im Gleichstand alphabetisch | `tabellen-rechner.test.js`, BST TC-10/11/12, BST TC-12 |
| TC-13 | Tabelle ändert sich sofort nach jedem gespeicherten Ergebnis, ohne Neuladen | `tabellen-rechner.test.js`, `turnier-service.test.js`, BST TC-13 |
| TC-14 | Nach F5 sind Turnier, Spielplan, alle Ergebnisse und Tabelle unverändert; genau ein Eintrag `matchday.turnier.v1`; beschädigte Daten → Warnung, Daten bleiben bis zum bestätigten Ersetzen erhalten; Speicherfehler → kein falscher Erfolg | `local-storage-adapter.test.js`, `speicherung.test.js`, `turnier-ablauf.test.js`, `turnier-service.test.js`, BST TC-14 |
| TC-15 | Nach dem Spielplan keine Knöpfe und kein Formular für Mannschaften, Hinweis sichtbar; Service lehnt Änderungen ab | `domaenen-validierung.test.js`, `turnier-service.test.js`, `turnier-ablauf.test.js`, BST TC-15 |
| TC-16 | Kein Anmeldefeld; alle Bereiche über die Navigation direkt erreichbar | BST TC-16 |
| TC-17 | Bedienung ohne Netz möglich; keine Anfrage an fremde Server; keine externen Dateien im Code | `projekt-konfiguration.test.js`, BST TC-17 und „Gesamt“ |
| TC-18 | Bei 1366 × 768 kein horizontales Scrollen, alle Bereiche nutzbar, in Chrome und Edge | BST TC-18 (nur Chromium) |
| TC-19 | Nach jedem der 28 Ergebnisse bei 8 Mannschaften ist die Tabelle in höchstens 2 s aktualisiert | `tabellen-rechner.test.js` (nur Berechnung), BST TC-19 (Oberfläche) |
| TC-20 | Eine Testperson trägt ein Ergebnis in höchstens 60 s ein, in 3 Versuchen | – |

Manuell bleiben **TC-18 in Edge** und **TC-20 mit einer Testperson**. Unabhängig davon prüft der Projektverantwortliche den Gesamtablauf von Hand unter Windows; welche Testfälle ein solcher Lauf tatsächlich berührt hat, steht in Traceability §10.

Zusätzlich prüft der Browser-Systemtest im Fall „Gesamt“, dass während aller Testfälle **kein JavaScript-Fehler** in der Konsole auftritt.

## 7. Referenzturnier für den Gesamtablauf

Mannschaften: Team Rot, Team Blau, Team Grün, Team Gelb, Team Weiß. Endstände: Rot–Blau 2:0, Rot–Grün 1:1, Rot–Gelb 0:1, Rot–Weiß 3:0, Blau–Grün 4:0, Blau–Gelb 1:1, Blau–Weiß 2:2, Grün–Gelb 2:1, Grün–Weiß 0:0, Gelb–Weiß 1:0.

| Platz | Mannschaft | SP | S | U | N | T | GT | TD | PKT |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Team Rot | 4 | 2 | 1 | 1 | 6 | 2 | +4 | 7 |
| 2 | Team Gelb | 4 | 2 | 1 | 1 | 4 | 3 | +1 | 7 |
| 3 | Team Blau | 4 | 1 | 2 | 1 | 7 | 5 | +2 | 5 |
| 4 | Team Grün | 4 | 1 | 2 | 1 | 3 | 6 | −3 | 5 |
| 5 | Team Weiß | 4 | 0 | 2 | 2 | 2 | 6 | −4 | 2 |

Rot und Gelb sowie Blau und Grün haben gleich viele Punkte; die Tordifferenz entscheidet.

## 8. Befunde

Fällt beim Testen ein Fehler auf, bekommt er eine ID `F-xx` und wird im Testprotokoll §4 mit Fundstelle, Ursache, Korrektur (Commit) und Nachweis festgehalten. Zu jeder Korrektur gehört ein Test, der vorher fehlgeschlagen ist und danach besteht. Fehler im Testcode selbst werden korrigiert, aber nicht als Befund der App gezählt.

## 9. Abschlusskriterien für Phase 5

- `npm test` und `npm run lint` fehlerfrei in U-C **und** U-W auf demselben Code-Stand.
- Browser-Systemtest: alle Testfälle bestanden.
- Jede Gegenprobe wird von mindestens einem Test erkannt.
- Alle Befunde behoben oder mit Begründung offen dokumentiert.
- Manuelle Restprüfungen erledigt und protokolliert: TC-18 in Edge, TC-20 mit Testperson.
- Ergebnisse zusammengefasst im Testbericht (#37).
