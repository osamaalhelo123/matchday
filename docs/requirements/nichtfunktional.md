# Nichtfunktionale Anforderungen und Randbedingungen – MatchDay

**Stand:** 24.11.2026 · **Status:** korrigierter Entwurf nach Professorengespräch vom 20.11.2026; vor Übernahme selbst prüfen

## 1. Einordnung nach Rückmeldung von Prof. Petersen

Funktionale Anforderungen beschreiben **Systemverhalten / Funktionen**. Qualitätsanforderungen beschreiben **messbare Eigenschaften** der Ausführung. Randbedingungen schränken **Projekt und technische Lösung** ein. Die ursprüngliche Datei enthielt mehrere fachlich funktionale Aussagen in der NFR-Tabelle. Diese sind hier herausgenommen und vorhandenen `REQ`-IDs zugeordnet. Es wurden keine realen Testergebnisse behauptet.

## 2. Messbare Qualitätsanforderungen

| ID | Qualitätsaspekt | Qualitätsanforderung | Späterer Nachweis |
|---|---|---|---|
| **NFR-01** | Browser-Kompatibilität | Die Desktop-Oberfläche ist im unterstützten Windows-Testaufbau bei 1366 × 768 px und 100 % Zoom in aktuellen stabilen Versionen von Chrome und Edge ohne verdeckte Pflichtaktionen bedienbar. | Vollständigen Durchlauf mit 4 Teams in beiden Browsern prüfen. |
| **NFR-02** | Reaktionszeit | Bei 8 Teams und höchstens 28 Ligaspielen werden Ergebnisänderung und aktualisierte Tabelle jeweils spätestens 2 Sekunden nach Bestätigung sichtbar. | Bei 8 Teams fünf Änderungen messen; zusätzlich vollständigen Ligaablauf auf Korrektheit testen. |
| **NFR-03** | Bedienbarkeit | Nach kurzer Einführung kann eine Turnierleitung einen bekannten Endstand eines vorhandenen Spiels innerhalb von 60 Sekunden eintragen und speichern. | Drei Testeingaben mit Stoppuhr; jede höchstens 60 Sekunden. |

**Wichtig:** Die 2 Sekunden, 60 Sekunden sowie Browser- und Bildschirmvorgaben sind **Projekt-Testziele**, keine Zusicherung des Professors. Sie gelten vorbehaltlich des Requirements-Reviews.

## 3. Funktionale Inhalte, die aus der bisherigen NFR-Tabelle herausgenommen wurden

| Alte Stelle | Inhalt | Richtiger Ort / Status |
|---|---|---|
| **NFR-04** | Kernfunktionen ohne Internet nutzbar | **REQ-17**: Offline-Nutzbarkeit nach lokalem Start; keine Cloud-Synchronisierung zugesagt. |
| **NFR-05** | Turnierdaten nach Neuladen und Browserneustart verfügbar | **REQ-14**: Turnierdaten lokal erhalten; Text zur Wiederherstellung präzisiert. |
| **NFR-06** | Ungültige Eingaben zurückweisen und Fehlermeldung anzeigen | Bereits funktional in **REQ-01, REQ-05, REQ-08, REQ-15** abgedeckt; verständliche Hinweise in REQ-01/08 präzisiert. |
| **NFR-07** | Anzeige ohne Login und keine externen Dienste | **REQ-16** (ohne Login); technische Vorgabe zur externen Datenübertragung unter **RB-05**. |
| **RB-04** | Teams nach Spielplanerstellung nicht mehr bearbeiten | **REQ-15** (funktional); der bisherige Eintrag RB-04 wird nicht als Randbedingung weitergeführt. |

**ID-Historie:** Alte `NFR-04` bis `NFR-07` sind ab dieser Revision **keine aktiven NFR-IDs mehr**. Nummern wurden absichtlich nicht neu vergeben, damit frühere Referenzen nachvollziehbar bleiben. Referenzen in `priorisierung.md`, `traceability.md` usw. müssen vor `v0.1` entsprechend angepasst werden.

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
- [Funktionale Anforderungen](anforderungen.md) (REQ-01, 05, 08, 14–17).
- [Produktvision](vision.md), [User Stories](user-stories.md), [Interviews](erhebung/interview-gesamtauswertung-fuer-claude.md).

**Vor dem Tag v0.1:** Übereinstimmung von REQ, NFR, RB, User Stories und Priorisierung kontrollieren; Testwerte bestätigen.


