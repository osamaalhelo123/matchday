# MatchDay – Testbericht

**Stand:** 09.12.2026  
**Issue:** #37 (Phase 5 – Tests)  
**Ablage:** `docs/testing/04_testbericht.md`  
**Geprüfter Code-Stand:** Branch `phase-4-implementierung`, zuletzt `c1c975a` (U-C) bzw. `30061ff` (U-W). Zwischen beiden Ständen wurde nur ein Integrationstest verschärft; der Anwendungscode ist gleich.

Dieser Bericht fasst die Phase-5-Tests zusammen. Wie getestet wird, steht im [Testkonzept](01_testkonzept.md). Jeder einzelne Lauf steht im [Testprotokoll](02_testprotokoll.md). Der Abgleich mit den Akzeptanzkriterien steht in [`03_akzeptanztests.md`](03_akzeptanztests.md), der Status je Testfall in der [Traceability](../03_traceability.md) §10.

## 1. Ergebnis auf einen Blick

| Bereich | Ergebnis |
|---|---|
| Automatisierte Tests (`npm test`) | **199 von 199** bestanden: bei Claude (TL-30) und beim Projektverantwortlichen unter Windows (TL-26) |
| Lint | fehlerfrei: bei Claude ersatzweise mit lokaler ESLint (TL-30), unter Windows mit `npm run lint` (TL-26) |
| Browser-Systemtest | **19 von 19** Testfällen bestanden (TL-24, Chromium) |
| Gegenproben | **71 von 71** absichtlich eingebauten Fehlern erkannt |
| Befunde | 1 Fehler der App gefunden (F-01, Issue #50), behoben und unter Windows bestätigt; **0 offene Fehler** |
| Akzeptanzkriterien | **34 von 34** erfüllt, alle 17 MUSS-Anforderungen nachgewiesen |
| Qualitätsanforderungen | NFR-01, NFR-02 und NFR-03 erfüllt; bei NFR-01 und NFR-03 mit Kennzeichnungen (§8) |

## 2. Testgegenstand und Umfang

Geprüft wurde die gesamte Anwendung in `src/`: Oberfläche, TurnierService, Domäne und Speicher. Grundlage sind die Testfälle TC-01 bis TC-20 aus dem Testkonzept.

Nicht geprüft wurden andere Browser als Chrome/Chromium und Edge (z. B. Firefox, Safari), Mobilgeräte, andere Fenstergrößen als 1366 × 768 sowie ein tatsächlich voller Browser-Speicher. Der volle Speicher wurde mit einer Attrappe nachgestellt. Diese Punkte liegen außerhalb der Anforderungen (NFR-01 nennt nur Chrome und Edge bei 1366 × 768).

## 3. Umgebungen und Durchläufe

| Umgebung | Wer | Läufe | Werkzeuge |
|---|---|---|---|
| U-C | Claude | 17 | Linux, Node.js 22, Ersatz-ESLint 10.1.0, Playwright 1.63.0 mit Chromium 153 ohne Bildschirm |
| U-W | Projektverantwortlicher | 15 + Angabe TL-33 | Windows 11, Node.js 26.14.0, npm 11.21.3, Google Chrome 158.0.8127.108, Microsoft Edge 158.0.4370.61, Testperson |

Zusammen sind es 32 Testläufe vom 03.12. bis 07.12.2026 und eine ergänzende Angabe vom 09.12.2026 (TL-33). Ergebnisse beider Umgebungen werden nie zusammengelegt; jede Aussage nennt ihre Umgebung.

## 4. Ergebnisse je Testebene

| Ebene | Umfang | Ergebnis U-C | Ergebnis U-W |
|---|---|---|---|
| Statische Prüfung | ESLint, empfohlene Regeln, `src/`, `tests/`, Konfiguration | keine Befunde (TL-30) | keine Befunde (TL-26) |
| Unit-Tests | 188 Tests in 8 Dateien | bestanden (TL-30) | bestanden (TL-26) |
| Integrationstests | 11 Tests in 2 Dateien: Domäne + Speicher; Service + Domäne + Speicher-Adapter | bestanden (TL-30) | bestanden (TL-26) |
| Systemtest automatisiert | 19 Testfälle über die Oberfläche (TC-01 bis TC-19, „Gesamt“) | 19 von 19 bestanden nach F-01 (TL-24) | nicht ausgeführt |
| Systemtest manuell | Gesamtablauf mit 5 Mannschaften; Nachprüfung F-01; Abläufe in Edge und Chrome | – | bestanden (TL-20, TL-27, TL-28, TL-32) |
| Akzeptanz / Usability | TC-20 mit Testperson | – | bestanden: 29 s, 19 s, 16 s (TL-29) |

**Messwerte der Qualitätsanforderungen:**

| TC | Sollwert | Gemessen | Bewertung |
|---|---|---|---|
| TC-18 (NFR-01) | Chrome **und** Edge unter Windows, 1366 × 768, alle Pflichtaktionen, Version protokolliert | Chromium (Linux): alle Pflichtaktionen, kein horizontales Scrollen bei 8 Mannschaften. Windows 11: Edge 158.0.4370.61 bei 1366 × 768 mit 5 Mannschaften und Chrome 158.0.8127.108; Umbenennen, Entfernen, Navigation, Ergebnisse, Tabelle, Neuladen erfolgreich; 1366 × 768 in beiden Browsern über Gerätesimulation (TL-33) | erfüllt; 100 % Zoom nicht ausdrücklich protokolliert |
| TC-19 (NFR-02) | 5 von 5 Messungen ≤ 2 s | 28 von 28, Median 1 ms, Maximum 3 ms | erfüllt |
| TC-20 (NFR-03) | 3 von 3 Eingaben ≤ 60 s | 29 s, 19 s, 16 s; die Testperson wurde mit jedem Versuch schneller | erfüllt; Einweisungsdauer nicht gemessen |

## 5. Testabdeckung

**Anforderungen:** Jede Anforderung REQ-01 bis REQ-17 und NFR-01 bis NFR-03 hat mindestens einen Testfall. Jedes der 34 Akzeptanzkriterien ist mit einem ausgeführten Test belegt (`03_akzeptanztests.md` §2). Beim Abgleich fiel auf, dass AK-09-05 im Integrationstest nur teilweise geprüft war. Der Test wurde verschärft (`c1c975a`, TL-30).

**Code** (TL-31, Werkzeug von Node.js, nur Dateien, die `npm test` erreicht):

| Datei | Zeilen | Zweige | Nicht erreichte Stellen |
|---|---|---|---|
| alle erreichten Dateien in `src/` | 98,61 % | 96,47 % | – |
| `app/turnier-service.js` | 98,41 % | 93,44 % | Weiterwerfen unerwarteter Programmierfehler beim Laden; Prüfung „mehr als 8 Mannschaften“ in geladenen Daten, die schon die Strukturprüfung im Speicher abfängt (doppelte Absicherung) |
| `domain/spielplan-generator.js` | 97,14 % | 93,33 % | zwei Zweige der Selbstprüfung (Mannschaft gegen sich selbst, falsche Spielzahl je Runde), nur bei fehlerhaften gespeicherten Daten erreichbar |
| `storage/local-storage-adapter.js` | 94,96 % | 95,83 % | Standardzugriff auf `localStorage`. Die Tests übergeben einen eigenen Speicher; im Browser läuft dieser Weg im Browser-Systemtest (Gegenprobe G-68) |
| `storage/turnier-struktur.js` | 98,31 % | 98,21 % | Prüfung „Spiel ohne ID“ |
| alle übrigen Dateien | 100 % | 97 bis 100 % | – |

Die Oberfläche (`src/ui/`, `src/main.js`) braucht einen Browser und wird deshalb nicht mit Node.js gemessen. Sie ist über den Browser-Systemtest abgedeckt, und 12 Gegenproben an allen Oberflächen-Modulen wurden erkannt.

## 6. Gegenproben

Eine Gegenprobe baut absichtlich einen Fehler in eine Kopie des Codes ein. Sie gilt als erkannt, wenn mindestens ein Test fehlschlägt.

| Bereich | Gegenproben | Anzahl | Erkannt |
|---|---|---|---|
| Domäne (Validierung, Fachobjekte, Spielplan, Tabelle) | G-01 bis G-46, anteilig | 33 | 33 |
| Speicher (Adapter, Struktur, Repository) | G-01 bis G-46, anteilig | 13 | 13 |
| TurnierService | G-47 bis G-59 | 13 | 13 |
| Oberfläche (Eingabe, drei Ansichten, `dom.js`, `main.js`) | G-60 bis G-71 | 12 | 12 |
| **Summe** | G-01 bis G-71 | **71** | **71** |

In Phase 5 (G-47 bis G-71) wurde jeder Fehler sofort erkannt, deshalb musste kein Test ergänzt werden. Je Gegenprobe ist im Testprotokoll §3 festgehalten, wie viele Tests bzw. Testfälle fehlschlugen.

## 7. Befunde

| Nr. | Issue | Schwere | Beschreibung | Status |
|---|---|---|---|---|
| F-01 | #50 (`bug`) | mittel: keine falschen Daten, aber die vorgeschriebene Fehlermeldung (REQ-08, AK-04-02) fehlte | Bei `-1` oder `1,5` blockierte die eingebaute Browser-Prüfung das Absenden. Statt der Meldung der App erschien nur kurz eine Blase des Browsers | behoben in `6eac41a` (`novalidate`); TC-08 vorher fehlgeschlagen (TL-23), danach bestanden (TL-24); Gegenprobe G-71; unter Windows bestätigt (TL-27). Issue #50 schließt mit dem Merge von PR #48 |

Weitere Erkenntnisse, die keine Fehler der App sind:

- **TL-19 korrigiert:** Der Browserablauf vom 06.12. prüfte noch ohne Assertions und hatte die Meldung nach `-1` als erschienen gewertet. Tatsächlich stand dort noch die Meldung des vorherigen leeren Versuchs. Das ist als Nachtrag im Testprotokoll vermerkt. Daraus folgte der automatisierte Systemtest mit Assertions.
- **Fehler im Testcode:** Zwei Fehler in neuen Tests wurden vor dem Commit behoben und nicht als Befund gezählt. Ein Integrationstest las den Mannschaftsnamen aus der Tabellenzeile, die nur `teamId` enthält. Der Systemtest las das Ergebnis, bevor der Ersetzen-Dialog sein Schließen gemeldet hatte.

**Offene Fehler: keine.**

## 8. Abweichungen und Einschränkungen

- **A-01:** TC-18 in Edge wurde mit 5 statt 4 Mannschaften durchgeführt. Für die Darstellung ist das unkritisch, weil die Seite mit 5 Mannschaften eher stärker gefüllt ist (Testprotokoll §5).
- **Kennzeichnungen bei NFR-01 / TC-18:**
  - 1366 × 768 wurde in Chrome und Edge über die **Gerätesimulation** der Entwicklertools geprüft (TL-33), nicht über die echte Fenstergröße.
  - **100 % Zoom** ist nicht ausdrücklich protokolliert.
  - Belegt sind Chrome und Edge unter Windows 11 mit Versionen, alle Pflichtaktionen und Neuladen (TL-28, TL-32).
- **Kennzeichnung bei NFR-03:** Die Einweisungsdauer der Testperson wurde nicht separat gemessen. NFR-03 verlangt höchstens 5 Minuten. Ein Nachweis wäre nur mit einem neuen Durchgang und einer weiteren Testperson möglich.
- **Nicht protokolliert:** Browser bei TL-20 und TL-27.
- **Umgebung U-C:** ohne Vite und ohne Paketinstallation. Die App wurde dort über einen einfachen lokalen Server ausgeliefert, ESLint lief als Ersatzinstallation. Unter Windows liefen `npm test` und `npm run lint` mit den echten Projektwerkzeugen (TL-26).
- **TC-19:** Die Zeit wurde im Browser gemessen, nicht mit der Stoppuhr, und zwar vom Klick bis zur neu gezeichneten Tabelle in Chromium unter Linux. Der Abstand zum Grenzwert ist mit 3 ms gegenüber 2 s sehr groß.
- **Browser-Systemtest:** lief nur bei Claude; er ist kein Teil von `npm test`.

## 9. Fazit und Empfehlung

Die funktionalen Anforderungen sind vollständig und in beiden Umgebungen nachgewiesen. Der einzige gefundene Fehler ist behoben und bestätigt. Die Tests bemerken eingebaute Fehler zuverlässig (71 von 71).

**Empfehlung:** Aus Sicht der Tests spricht nichts gegen das Zusammenführen von PR #48. Phase 5 ist abgeschlossen; die Kennzeichnungen in §8 bleiben als bekannte Einschränkungen bestehen.
