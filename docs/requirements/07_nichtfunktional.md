# Nichtfunktionale Anforderungen und Randbedingungen – MatchDay

**Stand:** 06.12.2026 · **Status:** korrigiert nach Professorengesprächen vom 20.11.2026 und (Rückmeldung zu NFR-03 und zur Einordnung von Kompatibilität) Anfang Dezember 2026

## 1. Einordnung nach Rückmeldung von Prof. Petersen

Funktionale Anforderungen beschreiben **Systemverhalten / Funktionen**. Qualitätsanforderungen beschreiben **messbare Eigenschaften** der Ausführung. Randbedingungen schränken **Projekt und technische Lösung** ein. Die ursprüngliche Datei enthielt mehrere fachlich funktionale Aussagen in der NFR-Tabelle. Diese sind hier herausgenommen und vorhandenen `REQ`-IDs zugeordnet. Es wurden keine realen Testergebnisse behauptet.

## 2. Messbare Qualitätsanforderungen

Einordnung nach den acht Qualitätsmerkmalen der ISO/IEC 25010 (Architekturfolien, Tabellen 6 bis 10).

| ID | Qualitätsmerkmal (ISO/IEC 25010) | Qualitätsanforderung (messbar) | Messverfahren und Sollwert |
|---|---|---|---|
| **NFR-01** | **Portabilität** – Teilmerkmal Anpassbarkeit (Lauffähigkeit in den unterstützten Browserumgebungen) | MatchDay ist unter Windows in **Google Chrome** und **Microsoft Edge** (jeweils die zum Testzeitpunkt aktuelle stabile Version; Versionsnummer wird im Testprotokoll festgehalten) bei einem Browserfenster von **1366 × 768 px** und **100 % Zoom** vollständig bedienbar: Jede Pflichtaktion (Turnier anlegen, Mannschaft hinzufügen/umbenennen/entfernen, Spielplan erstellen, Endstand speichern/korrigieren, Tabelle ansehen) ist ohne horizontales Scrollen erreichbar und auslösbar. | Kompletter Turnierablauf mit 4 Mannschaften in **beiden** Browsern. Sollwert: **alle** Pflichtaktionen erfolgreich, **0** nicht erreichbare Bedienelemente. |
| **NFR-02** | **Effizienz** – Teilmerkmal Zeitverhalten | Bei 8 Mannschaften und 28 Ligaspielen sind ein gespeicherter oder korrigierter Endstand und die neu berechnete Tabelle **spätestens 2 Sekunden** nach dem Klick auf „Speichern“ sichtbar. | **5** Ergebnisänderungen messen (Stoppuhr bzw. Browser-Entwicklerwerkzeuge), gemessen vom Klick auf „Speichern“ bis zur sichtbaren Aktualisierung von Ergebnis und Tabelle. Sollwert: **5 von 5** Messungen ≤ 2 s. |
| **NFR-03** | **Usability** – Teilmerkmal Erlernbarkeit/Bedienbarkeit | Eine Testperson, die MatchDay nicht mitentwickelt hat, kann nach einer Einweisung von **höchstens 5 Minuten** den ihr genannten Endstand eines vorhandenen Spiels in **höchstens 60 Sekunden** eintragen und speichern. | **3** Eingaben mit Stoppuhr, gemessen von der Nennung des Endstands bis zur sichtbaren Bestätigung in der App. Sollwert: **3 von 3** Eingaben ≤ 60 s. |

**Warum NFR-01 nicht mehr „Kompatibilität“ heißt:** Kompatibilität bedeutet nach ISO/IEC 25010 (Folien, Tabelle 6 und 7) *Koexistenz* und *Interoperabilität*, also das Zusammenarbeiten mit anderen Systemen. MatchDay tauscht keine Daten mit anderen Systemen aus. NFR-01 beschreibt dagegen, dass die Anwendung in festgelegten Browserumgebungen läuft, und gehört deshalb zur **Portabilität (Anpassbarkeit)**. Inhalt und ID bleiben gleich; nur Einordnung und Messbarkeit wurden präzisiert.

**Unklare Begriffe ersetzt (06.12.2026):** „nach kurzer Einführung“ (NFR-03) → Einweisung von höchstens 5 Minuten; „aktuelle Versionen“ und „ohne verdeckte Pflichtaktionen“ (NFR-01) → festgehaltene Versionsnummer, Liste der Pflichtaktionen, kein horizontales Scrollen; „nach Bestätigung“ (NFR-02) → Messung ab Klick auf „Speichern“.

**Wichtig:** Die 2 Sekunden, 60 Sekunden, 5 Minuten sowie Browser- und Bildschirmvorgaben sind **Projekt-Testziele**, keine Vorgaben des Professors.

## 3. Funktionale Inhalte, die aus der bisherigen NFR-Tabelle herausgenommen wurden

| Alte Stelle | Inhalt | Richtiger Ort / Status |
|---|---|---|
| **NFR-04** | Kernfunktionen ohne Internet nutzbar | **REQ-17**: Offline-Nutzbarkeit nach lokalem Start; keine Cloud-Synchronisierung zugesagt. |
| **NFR-05** | Turnierdaten nach Neuladen und Browserneustart verfügbar | **REQ-14**: Turnierdaten lokal erhalten; Text zur Wiederherstellung präzisiert. |
| **NFR-06** | Ungültige Eingaben zurückweisen und Fehlermeldung anzeigen | Bereits funktional in **REQ-01, REQ-05, REQ-08, REQ-15** abgedeckt; verständliche Hinweise in REQ-01/08 präzisiert. |
| **NFR-07** | Anzeige ohne Login und keine externen Dienste | **REQ-16** (ohne Login); technische Vorgabe zur externen Datenübertragung unter **RB-05**. |
| **RB-04** | Teams nach Spielplanerstellung nicht mehr bearbeiten | **REQ-15** (funktional); der bisherige Eintrag RB-04 wird nicht als Randbedingung weitergeführt. |

**ID-Historie:** Alte `NFR-04` bis `NFR-07` sind ab dieser Revision **keine aktiven NFR-IDs mehr**. Nummern wurden absichtlich nicht neu vergeben, damit frühere Referenzen nachvollziehbar bleiben. Referenzen in `09_priorisierung.md`, `03_traceability.md` usw. müssen vor `v0.1` entsprechend angepasst werden.

## 4. Randbedingungen

| ID | Randbedingung | Begründung / Quelle |
|---|---|---|
| **RB-01** | Lokale Webanwendung für einen Rechner, ohne Mehrgeräte-Synchronisation und ohne eigenen öffentlichen Onlinedienst im MVP. | Projektentscheidung; Architektur wird erst in Phase 2 endgültig festgelegt. |
| **RB-02** | Liga-MVP: 4–8 Teams, eine Jeder-gegen-jeden-Runde, Ergebnisse und Ligatabelle; kein verpflichtender K.-o.-Modus. | Bestätigte Umfangsentscheidung 18.11.2026. |
| **RB-03** | Projektdokumente liegen als Markdown im GitHub-Repository, mit nachvollziehbaren IDs für Anforderungen und Tests. | Offizielle Projektaufgabe. |
| **RB-05** | Der Standardbetrieb der lokalen Version darf nicht davon abhängen, dass Turnierdaten an externe Dienste übertragen werden. | Abgrenzung der Einzelplatzlösung; im Architekturentwurf prüfen. |

`RB-04` entfällt als aktive Randbedingung (siehe REQ-15).

## 5. Annahmen und Testgrenzen

- Die lokale Anwendung ist auf dem vorgesehenen Gerät gestartet und ihre Ressourcen sind verfügbar; der endgültige Startweg folgt in Architektur und README.
- Lokal gespeicherte Daten können verloren gehen, wenn der Browser-Speicher absichtlich gelöscht wird; eine Cloud-Sicherung gehört nicht zum MVP.
- Die Prüfverfahren verwenden 4, 5 bzw. 8 Teams als Stichproben; MatchDay ist nicht auf diese Testfälle beschränkt, sondern unterstützt den gesamten Bereich 4–8.
- Weder die Qualitätswerte noch die technische Lösung sind bisher durch einen Softwaretest bestätigt.

## 6. Quellen und Änderungsgrund

- Professorengespräch 20.11.2026 (Transkription, besonders ca. 00:00–02:00), teilweise fehlerhaft transkribiert. **Sicher erkennbar:** Persistenz und Fehlermeldungen sind funktional; RB-04 ist funktional laut Projektverfasser. Weitere Zuordnungen sind eine fachliche Überarbeitung, keine wörtliche Professorenaussage.
- [Funktionale Anforderungen](05_anforderungen.md) (REQ-01, 05, 08, 14–17).
- [Produktvision](01_vision.md), [User Stories](04_user-stories.md), [Interviews](erhebung/interview-gesamtauswertung-fuer-claude.md).

**Vor dem Tag v0.1:** Übereinstimmung von REQ, NFR, RB, User Stories und Priorisierung kontrollieren; Testwerte bestätigen.


