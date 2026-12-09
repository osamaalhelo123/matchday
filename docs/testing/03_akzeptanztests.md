# MatchDay – Akzeptanztests

**Stand:** 09.12.2026  
**Issue:** #36 (Phase 5 – Tests)  
**Ablage:** `docs/testing/03_akzeptanztests.md`

Hier wird jedes Akzeptanzkriterium (AK) aus den Anforderungen mit einem konkreten Prüfschritt, dem erwarteten Ergebnis, dem zugehörigen Testfall (TC) und dem **tatsächlich ausgeführten** Nachweis verknüpft. Daraus folgt, ob die Anforderungen erfüllt sind.

## 1. Grundlagen und Leseregeln

- **Quellen der Kriterien:** AK-01-01 bis AK-01-04 aus [`05_anforderungen.md`](../requirements/05_anforderungen.md) (REQ-01), AK-02-01 bis AK-09-05 aus [`04_user-stories.md`](../requirements/04_user-stories.md), Sollwerte NFR-01 bis NFR-03 aus [`07_nichtfunktional.md`](../requirements/07_nichtfunktional.md), Beispieltests A bis F aus `05_anforderungen.md` §7. Alle 17 funktionalen Anforderungen sind MUSS-Anforderungen ([`09_priorisierung.md`](../requirements/09_priorisierung.md) §3.1).
- **Nachweis:** nur Läufe aus dem [Testprotokoll](02_testprotokoll.md). **U-C** = Claude, **U-W** = Projektverantwortlicher unter Windows. „BST“ = automatisierter Browser-Systemtest (`tests/system/browser-systemtest.mjs`, Lauf TL-24); „Integration“ = `tests/integration/turnier-ablauf.test.js`; „Unit“ = Dateien unter `tests/unit/`. Unit- und Integrationstests liefen in U-C (TL-24, TL-30) und in U-W (TL-26) mit 199 von 199 bestanden.
- **Ergebnis:** **erfüllt** = durch mindestens einen ausgeführten Test belegt; **teilweise** = nur ein Teil des Kriteriums belegt; **offen** = kein Nachweis.
- **Abnahme:** Dieses Dokument ist die Grundlage für die Abnahme. Die Entscheidung trifft der Projektverantwortliche.

Die Beispieldaten in den Prüfschritten sind die Eingaben, mit denen die Tests tatsächlich laufen (Referenzturnier: [Testkonzept](01_testkonzept.md) §7).

## 2. Funktionale Akzeptanzkriterien

### US-01 / REQ-01 – Turnier anlegen

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-01-01 | „  Freitagscup “ eingeben, „Turnier erstellen“ | Turnier „Freitagscup“ angelegt (Name getrimmt) | TC-01 | BST TC-01; Unit; U-W TL-20 | erfüllt |
| AK-01-02 | nach dem Anlegen Turnierbereich ansehen | „Freitagscup“ wird angezeigt | TC-01 | BST TC-01 | erfüllt |
| AK-01-03 | nur Leerzeichen eingeben, „Turnier erstellen“ | Meldung „Bitte gib einen Turniernamen ein.“, kein Turnier | TC-01 | BST TC-01; Unit | erfüllt |
| AK-01-04 | bei vorhandenem „Freitagscup“ „Hallencup“ anlegen; einmal „Abbrechen“, einmal „Ersetzen“; zusätzlich Ersetzen mit Speicherfehler | Rückfrage erscheint; Abbrechen und Speicherfehler lassen „Freitagscup“ unverändert; Ersetzen legt „Hallencup“ (`turnier-002`) ohne Mannschaften an | TC-01 | BST TC-01; Unit „bestätigtes Ersetzen mit Speicherfehler“; Integration | erfüllt |

### US-02 / REQ-02 bis REQ-04, REQ-15 – Mannschaften verwalten

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-02-01 | „  Team Rot  “, dann „  team ROT “, dann nur Leerzeichen hinzufügen | „Team Rot“ in der eingegebenen Schreibweise; Duplikat mit „Eine Mannschaft mit dem Namen „team ROT“ gibt es bereits.“ und leerer Name mit „Bitte gib einen Mannschaftsnamen ein.“ abgewiesen | TC-02 | BST TC-02; Integration; Unit; U-W TL-20 | erfüllt |
| AK-02-02 | „Team Gelb“ in „  Team Weiß “ umbenennen; danach „Team Weiß“ in „TEAM ROT“ umbenennen | „Team Weiß“; zweite Umbenennung abgewiesen, Liste unverändert | TC-03 | BST TC-03; Unit | erfüllt |
| AK-02-03 | „Team Blau“ entfernen, Seite neu laden | „Team Blau“ fehlt, auch nach dem Neuladen | TC-04 | BST TC-04; Unit | erfüllt |
| AK-02-04 | Spielplan mit 4 Mannschaften erzeugen | Keine Knöpfe und kein Formular für Mannschaften; Hinweis „Mannschaften können nach der Spielplanerstellung nicht mehr geändert werden.“; der Service lehnt Änderungen ab | TC-15 | BST TC-15; Integration; Unit | erfüllt |

### US-03 / REQ-05, REQ-06 – Spielplan erzeugen

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-03-01 | 4 Mannschaften, „Spielplan erzeugen“ | 6 unterschiedliche Begegnungen in 3 Runden | TC-06 | BST TC-06; Unit | erfüllt |
| AK-03-02 | 5 Mannschaften (Referenzturnier) | 10 unterschiedliche Begegnungen | TC-06 | BST TC-06; Integration; U-W TL-20 | erfüllt |
| AK-03-03 | 4, 5 und 8 Mannschaften | Jedes Paar genau einmal, keine Mannschaft gegen sich selbst | TC-06 | BST TC-06; Unit | erfüllt |
| AK-03-04 | 3 Mannschaften; danach bis 8 auffüllen | Bei 3 Mannschaften ist „Spielplan erzeugen“ gesperrt, der Service lehnt ab; die neunte Mannschaft ist nicht eingebbar | TC-05 | BST TC-05; Unit | erfüllt |
| AK-03-05 | 5 Mannschaften, alle Runden-Reiter durchklicken | 5 Runden mit je 2 Spielen, je Runde „Spielfrei in Runde n: …“, niemand doppelt in einer Runde | TC-06, TC-07 | BST TC-06; U-W TL-20 (5 Runden, 10 Spiele) | erfüllt |

### US-04 / REQ-08 – Ergebnis eintragen

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-04-01 | bei einem ungewerteten Spiel zwei Torzahlen eintragen, „Speichern“ | Ergebnis wird übernommen | TC-08 | BST TC-08, TC-09; U-W TL-20 | erfüllt |
| AK-04-02 | `-1 : 2`, `1.5 : 0`, leer `: 1`, danach `0 : 0` | Die ungültigen Eingaben werden mit „Bitte gib für beide Mannschaften eine ganze Zahl ab 0 ein.“ am Spiel abgewiesen, nichts gespeichert; 0:0 gespeichert | TC-08 | BST TC-08 (nach Korrektur F-01); Unit; U-W TL-27 (`-1`, `1,5`) | erfüllt (nach F-01) |
| AK-04-03 | nach dem Speichern von 0:0 die Spielzeile ansehen | „Endstand 0 : 0“ und Knopf „Korrigieren“ | TC-08 | BST TC-08 | erfüllt |

### US-05 / REQ-09 – Ergebnis korrigieren

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-05-01 | gespeichertes 2:1 über „Korrigieren“ erneut bearbeiten | Felder bearbeitbar, erneutes Speichern möglich | TC-09 | BST TC-09; U-W TL-20, TL-28 | erfüllt |
| AK-05-02 | 2:1 auf 1:1 ändern | Spielzeile zeigt nur noch „Endstand 1 : 1“ | TC-09 | BST TC-09; Unit | erfüllt |
| AK-05-03 | Tabelle nach der Korrektur ansehen | Beide Mannschaften 1 Punkt, je 1 Unentschieden, TD 0; der alte Sieg zählt nicht mehr | TC-09 | BST TC-09; Unit; Integration | erfüllt |

### US-06 / REQ-10, REQ-11 – Punkte und Torwerte

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-06-01 | alle 10 Endstände des Referenzturniers eintragen | Punkte nach 3/1/0, z. B. Team Rot 7, Team Weiß 2 | TC-10 | BST TC-10/11/12; Integration; Unit; U-W TL-20 | erfüllt |
| AK-06-02 | wie oben | T, GT und TD laut Referenztabelle, z. B. Team Blau 7 : 5, TD +2 | TC-11 | BST TC-10/11/12; Integration; Unit; U-W TL-20 | erfüllt |
| AK-06-03 | bei 8 Mannschaften nacheinander 28 Ergebnisse eintragen | Nach jedem Ergebnis ist die Summe der Spalte SP genau 2 × Anzahl gewerteter Spiele; Spiele ohne Ergebnis zählen nicht | TC-10, TC-13 | BST TC-19; Unit | erfüllt |

### US-07 / REQ-12 – Rangfolge

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-07-01 | Referenzturnier | Mannschaften mit mehr Punkten stehen weiter oben | TC-12 | BST TC-10/11/12; Unit | erfüllt |
| AK-07-02 | Referenzturnier (Rot/Gelb je 7, Blau/Grün je 5 Punkte); gleiche TD mit unterschiedlichen Toren | Bei gleichen Punkten entscheidet die TD (Rot vor Gelb, Blau vor Grün), danach die Tore | TC-12 | BST TC-10/11/12; Unit „… entscheiden die erzielten Tore“; U-W TL-20 | erfüllt |
| AK-07-03 | „Adler“ schlägt „Zebras“ 1:0, „Ätna“ und „Bären“ ohne Spiel | Ränge 1, 2, 2, 4; Unit-Beispiel 1, 1, 3. Es entsteht kein zusätzliches Spiel, denn Spiele werden nur beim einmaligen Erzeugen des Spielplans angelegt | TC-12 | BST TC-12; Unit; Unit „ein zweiter Spielplan wird nicht erzeugt“ | erfüllt |
| AK-07-04 | „Zebras“, „Bären“, „Ätna“, „Adler“ ohne Ergebnis | Alle auf Platz 1, angezeigt als Adler, Ätna, Bären, Zebras | TC-12 | BST TC-12; Unit | erfüllt |

### US-08 / REQ-07, REQ-13, REQ-16 – Anzeige

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-08-01 | Spielplan mit 5 Mannschaften ansehen, Reiter wechseln | Reiter „Runde 1“ bis „Runde 5“ ohne Datum; der gewählte Reiter zeigt nur seine Spiele | TC-07 | BST TC-07 | erfüllt |
| AK-08-02 | Ergebnisse eintragen | Endstände an den Spielen und aktuelle Tabelle sofort sichtbar | TC-08, TC-11, TC-13 | BST TC-08, TC-10/11/12, TC-13; U-W TL-20 | erfüllt |
| AK-08-03 | App öffnen und alle Bereiche über die Navigation aufrufen | Kein Anmeldefeld, alle Bereiche erreichbar | TC-16 | BST TC-16; U-W TL-20, TL-28 (Navigation) | erfüllt |

### US-09 / REQ-14, REQ-17 – Datenerhalt und Offline-Nutzung

| AK | Prüfschritt (Eingabe) | Erwartetes Ergebnis | TC | Nachweis | Ergebnis |
|---|---|---|---|---|---|
| AK-09-01 | Referenzturnier, Seite neu laden (F5) | Turniername und Mannschaften wieder da | TC-14 | BST TC-14, TC-04; Integration; U-W TL-20, TL-28 | erfüllt |
| AK-09-02 | wie oben | Spielplan und alle 10 Endstände wieder da | TC-14 | BST TC-14; Integration; U-W TL-20 | erfüllt |
| AK-09-03 | wie oben | Tabelle identisch mit der Referenztabelle | TC-14 | BST TC-14; Integration | erfüllt |
| AK-09-04 | nach dem Laden der App das Netz abschalten, Turnier bis zur Tabelle durchspielen | Alles bedienbar, keine Anfrage an fremde Server | TC-17 | BST TC-17 und „Gesamt“; Unit `projekt-konfiguration` | erfüllt |
| AK-09-05 | Turnier mit Spielplan und einem Ergebnis; „Hallencup“ ohne Bestätigung anlegen; neu laden | Genau ein Eintrag `matchday.turnier.v1`; Turnier, Spielrunden und Ergebnis unverändert | TC-01, TC-14 | Integration (TL-30); BST TC-01, TC-14 | erfüllt |

## 3. Qualitätsanforderungen

| NFR | Sollwert | Tatsächlich gemessen | Ergebnis |
|---|---|---|---|
| NFR-01 Portabilität (TC-18) | Unter Windows in Chrome **und** Edge, 1366 × 768, 100 % Zoom, Version protokolliert: alle Pflichtaktionen (Turnier anlegen; Mannschaft hinzufügen, umbenennen, entfernen; Spielplan; Endstand speichern und korrigieren; Tabelle) ohne horizontales Scrollen, Ablauf mit 4 Mannschaften | **U-C:** Chromium 153 unter Linux bei 1366 × 768: alle Pflichtaktionen im BST (TC-01 bis TC-15), kein horizontales Scrollen mit 8 Mannschaften (TL-24). **U-W:** Windows 11, Edge 158.0.4370.61 bei 1366 × 768 mit 5 Mannschaften (TL-28, TL-32, Abweichung A-01) und Chrome 158.0.8127.108: Umbenennen und Entfernen, Navigation, Ergebnisse, Tabelle, Neuladen erfolgreich (TL-32); 1366 × 768 in beiden Browsern über die Gerätesimulation der Entwicklertools (TL-33) | **erfüllt mit Kennzeichnung:** 1366 × 768 als Gerätesimulation, nicht als echte Fenstergröße; 100 % Zoom nicht ausdrücklich protokolliert; Edge mit 5 statt 4 Mannschaften (A-01) |
| NFR-02 Effizienz (TC-19) | 8 Mannschaften, 28 Spiele: 5 von 5 Messungen ≤ 2 s vom Klick auf „Speichern“ bis zur aktualisierten Anzeige | **U-C:** 28 von 28 Messungen, Median 1 ms, Maximum 3 ms (Messung im Browser vom Klick bis zur neu gezeichneten Tabelle, TL-24) | **erfüllt** |
| NFR-03 Usability (TC-20) | Testperson, die nicht mitentwickelt hat, nach höchstens 5 Minuten Einweisung: 3 von 3 Eingaben ≤ 60 s | **U-W:** Testperson ohne vorherige MatchDay-Erfahrung: 29 s, 19 s, 16 s (TL-29) | **erfüllt** (Sollwert 3 von 3). Die Einweisungsdauer wurde nicht separat gemessen; die Vorbedingung „höchstens 5 Minuten“ ist damit nicht belegt |

## 4. Beispieltests aus den Anforderungen (§7)

| Beispiel | Inhalt | Nachweis | Ergebnis |
|---|---|---|---|
| A | 5 Teams → genau 10 Paarungen, jede einmal | BST TC-06; U-W TL-20 | erfüllt |
| B | 2:1 → Sieger 3 Punkte, TD +1; Verlierer 0, TD −1 | BST TC-09 (Sieger); Unit (beide Seiten) | erfüllt |
| C | 2:1 → 1:1: beide 1 Punkt, alte Werte weg | BST TC-09; Unit | erfüllt |
| D | Neuladen: Turnier, Teams, Spielplan, Ergebnisse, Tabelle erhalten | BST TC-14; Integration; U-W TL-20 | erfüllt |
| E | 0:0 gültig; negative und Dezimalwerte ungültig | BST TC-08; U-W TL-27 | erfüllt (nach F-01) |
| F | Vollständiger Gleichstand → gleicher Platz, kein Entscheidungsspiel | BST TC-12; Unit | erfüllt |

## 5. Ergebnis

- **Funktional:** 34 von 34 Akzeptanzkriterien erfüllt. Damit sind alle 17 MUSS-Anforderungen REQ-01 bis REQ-17 nachgewiesen. AK-04-02 war erst nach der Korrektur von Befund F-01 vollständig erfüllt (siehe [Testbericht](04_testbericht.md)).
- **Qualität:** NFR-01, NFR-02 und NFR-03 erfüllt; bei NFR-01 und NFR-03 mit den unten genannten Kennzeichnungen.
- **Nicht ausdrücklich belegt:** NFR-01: 100 % Zoom; 1366 × 768 nur als Gerätesimulation. NFR-03: Die Einweisungsdauer wurde nicht gemessen, die Vorbedingung „höchstens 5 Minuten“ ist daher nicht belegt.
- **Empfehlung:** Die Anforderungen sind erfüllt. Aus Sicht der Tests spricht nichts gegen die Abnahme; die Kennzeichnungen sind bekannt und dokumentiert.
