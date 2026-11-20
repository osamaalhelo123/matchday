# Nichtfunktionale Anforderungen und Randbedingungen – MatchDay

**Projekt:** MatchDay · Software Engineering · Hochschule Flensburg · WS 2026/27  
**Datei:** `docs/requirements/nichtfunktional.md`  
**Stand:** 19.11.2026 · **Status:** Vorschlag zur Prüfung und Freigabe durch den Projektverfasser (Phase 1 / v0.1)

## 1. Zweck und Geltungsbereich

Funktionale Anforderungen beschreiben, **was** MatchDay tut (z. B. Ergebnisse speichern, Tabelle berechnen). Nichtfunktionale Anforderungen (NFR) beschreiben, **wie gut und unter welchen Bedingungen** dies funktionieren muss. Alle unten genannten Grenzwerte sind **prüfbare Projektvorschläge**, keine wörtlichen Interviewaussagen oder vorgegebenen Zahlen des Professors. Sie müssen vor v0.1 geprüft und bei Bedarf angepasst werden.

**Bestätigter fachlicher Umfang:** lokale Liga-Webanwendung mit 4–8 Mannschaften, einer Jeder-gegen-jeden-Runde, Ergebnisverwaltung, automatischer Ligatabelle und Datenerhalt auf demselben Gerät. Kein Login, kein öffentlicher Live-Zugriff, kein verpflichtender K.-o.-Modus. Bei vollständig gleichen Punkten, Tordifferenzen und erzielten Toren gilt ein geteilter Tabellenplatz.

## 2. Messbare Qualitätsanforderungen

| ID | Qualitätsbereich | Nichtfunktionale Anforderung (prüfbar formuliert) | Prüfverfahren / Akzeptanz | Bezug und Begründung |
|---|---|---|---|---|
| **NFR-01** | Kompatibilität | MatchDay muss in den zum Testzeitpunkt aktuellen stabilen Desktop-Versionen von **Google Chrome und Microsoft Edge** auf einem Windows-Rechner mit **1366 × 768 px** bei 100 % Zoom bedienbar sein. | Einen vollständigen Beispiel-Turnierablauf mit vier Teams in beiden Browsern durchführen; keine verdeckten Pflichtaktionen oder horizontalen Seitenlaufleisten im Hauptformular. | Projektkonzept (Desktop-Browser); INT-01/02/03 E1. **Browserauswahl: Projektvorschlag**, noch zu bestätigen. |
| **NFR-02** | Reaktionszeit | Bei einem Turnier mit acht Teams und bis zu 28 Begegnungen müssen Speichern eines Ergebnisses und Aktualisieren der Ligatabelle jeweils **innerhalb von 2 Sekunden** nach der Aktion sichtbar abgeschlossen sein. | Im unterstützten Desktop-Browser bei vorbereitetem Acht-Team-Turnier fünf Ergebnisänderungen durchführen und jede sichtbare Reaktion messen. | INT-01/02 E4; Wunsch nach schneller Bedienung. **2 Sekunden: vorgeschlagener Qualitätswert.** |
| **NFR-03** | Bedienbarkeit | Nach einer kurzen Einführung muss die Turnierleitung einen bekannten Endstand eines vorhandenen Spiels in **höchstens 60 Sekunden** eingeben und speichern können. | Drei beispielhafte Ergebnisse nacheinander mit einer Stoppuhr erfassen; pro Eingabe höchstens 60 Sekunden. | INT-01/02 E4 nennen ca. 1 Minute; konkrete Testmethode ist Projektvorschlag. |
| **NFR-04** | Offline-Nutzung | Die lokale Anwendung muss **nach dem lokalen Start ohne aktive Internetverbindung** die Kernfunktionen Turnier anzeigen, Teams verwalten, Spielplan erzeugen, Endstände bearbeiten und Tabelle berechnen können. Die Kernfunktionen dürfen keine externen Webdienste voraussetzen. | App über die vorgesehene lokale Startmethode öffnen; Netzwerkverbindung trennen; vollständigen Turnierablauf testen. | Projektkonzept (lokale Webanwendung); INT-01/02/03 E3; technische Umsetzung in Phase 2 klären. |
| **NFR-05** | Zuverlässigkeit / Datenerhalt | Bereits gespeicherte Turnierdaten müssen nach dem Neuladen **und nach Schließen und erneutem Öffnen desselben unterstützten Browsers unter derselben Anwendungsadresse** erhalten bleiben, solange der lokale Browserspeicher nicht gelöscht wurde. | Fünf Teams, Spielplan und zwei Ergebnisse erfassen; Browser schließen, erneut öffnen und Daten samt berechneter Tabelle abgleichen. | REQ-14; US-09. Hinweis: Inkognito-Modus, gelöschter Browser-Speicher und Wechsel von Gerät/Browser sind nicht zugesichert. |
| **NFR-06** | Fehlertoleranz / Verständlichkeit | Bei ungültigen Eingaben (z. B. leerer Turniername, negative oder gebrochene Torzahl) muss die Oberfläche einen **sichtbaren und verständlichen Hinweis** anzeigen und darf den ungültigen Wert nicht als gültigen Datensatz speichern. | Mindestens vier Fehlereingaben testen; Hinweis sichtbar, gespeicherte Werte danach unverändert. | REQ-01, REQ-08 und REQ-05; konkrete Form der Hinweise wird im Design bestimmt. |
| **NFR-07** | Datenminimierung / Privatsphäre | Das Liga-MVP muss **ohne Benutzerkonto und ohne personenbezogene Spielerprofile** funktionieren. Turnier- und Ergebnisdaten werden im regulären Betrieb nicht durch die Anwendung an externe Dienste übertragen. | Ohne Anmeldung starten und alle Kernfunktionen nutzen; im Browser prüfen, dass die Anwendung dabei keine eigenen Datenanfragen an externe Dienste sendet. | REQ-16; Produktvision; Spielerprofile bewusst außerhalb des MVP. **Keine pauschale Aussage über rechtliche DSGVO-Konformität.** |

**Messumgebung festhalten:** Browser/Version, Betriebssystem, Bildschirmgröße, Testdaten (4 bzw. 8 Teams), Datum und Testergebnis werden später im Testbericht protokolliert. Alle Zeitangaben werden als überprüfbare Zielwerte und nicht als bereits gemessene Ergebnisse dokumentiert.

## 3. Randbedingungen (RB)

| ID | Randbedingung | Herkunft / Geltung |
|---|---|---|
| **RB-01** | Es wird zunächst eine **lokale Einzelplatz-Webanwendung** ohne eigenen Online-Dienst und ohne Mehrbenutzer-Synchronisierung entwickelt. | Bestätigte Projektentscheidung und Produktvision. |
| **RB-02** | Der fachliche MVP-Umfang bleibt auf **4–8 Teams**, **eine Liga-Einfachrunde**, **Ergebnisverwaltung** und **Ligatabelle** begrenzt. Ein K.-o.-System ist höchstens eine spätere Erweiterung. | Nutzerentscheidung vom 18.11.2026; `anforderungen.md`. |
| **RB-03** | Alle Projektdokumente werden als **Markdown** im GitHub-Repository geführt. Anforderungen und spätere Testfälle erhalten eindeutige IDs; die Verknüpfungen werden in der Traceability-Matrix dokumentiert. | Offizielle Projektaufgabe von Prof. Petersen. |
| **RB-04** | Nach Erstellung des Liga-Spielplans können Mannschaften im MVP nicht mehr hinzugefügt, umbenannt oder entfernt werden. | Bestätigte Projektentscheidung; REQ-15. |

## 4. Annahmen und Grenzen (AN)

- **AN-01:** Getestet wird auf einem handelsüblichen Windows-Laptop; konkrete Messdaten werden erst beim Test eingetragen.
- **AN-02:** Der lokale Browserspeicher ist verfügbar und wurde nicht absichtlich gelöscht. Keine Cloud-Sicherung und keine Synchronisierung auf andere Geräte.
- **AN-03:** Die Turnierleitung kennt die endgültigen Spielergebnisse; MatchDay erfasst im MVP keine Live-Tore, Karten oder Einzelspielerstatistiken.
- **AN-04:** Smartphone- und Tabletansichten sind als spätere Verbesserungen möglich, gehören aber nicht zu den verbindlichen Abnahmekriterien des ersten Release.

## 5. Abgrenzung und offene Freigaben

| Thema | Stand |
|---|---|
| **OFF-05: Unterstützte Geräte und Browser** | **Vorschlag**: Chrome und Edge unter Windows, mindestens 1366 × 768 px. Vor v0.1 durch Projektverfasser bestätigen. |
| **Offline-Betrieb / lokale Speicherung** | **Vorschlag zur Testpräzisierung** von bereits geplanter lokaler Nutzung. Startmethode und Speichertechnik werden in Phase 2 festgelegt. |
| **Zeitziele NFR-02/NFR-03** | **Vorschlag** zur Messbarkeit; kein bereits erzieltes Testergebnis. |
| **Zusatzfunktionen** | Keine Pflicht für Smartphone-App, Online-Live-Tabelle, Logins, Spielerstammdaten oder K.-o.-Baum. |

## 6. Quellen und Nachverfolgbarkeit

- [Detaillierte Anforderungen](anforderungen.md): REQ-01, REQ-05, REQ-08, REQ-14 bis REQ-16.
- [User Stories](user-stories.md): insbesondere US-04, US-08 und US-09.
- [Produktvision](vision.md) und [Stakeholder/Kontextfacetten](stakeholder.md).
- [Interviews INT-01 bis INT-03](erhebung/interview-gesamtauswertung-fuer-claude.md): insbesondere Block E (Geräte, Internet, Eingabezeit), Block D und F.
- Offizielle Software-Engineering-Projektaufgabe WS 2026/27: messbare nichtfunktionale Anforderungen und dokumentierte Randbedingungen.

**Weiteres Vorgehen:** Entwurf kontrollieren → Browser-/Zeitvorgaben bestätigen oder anpassen → `nichtfunktional.md` committen → anschließend Glossar, Priorisierung, Review und Traceability. Für die spätere Architektur können aus diesen NFR Qualitätsszenarien abgeleitet werden; ihre Erfüllung wird erst im Testbericht nachgewiesen.
