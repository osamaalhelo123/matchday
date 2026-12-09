# Stakeholder, Nutzerrollen und Kontextfacetten – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Dokument:** `docs/requirements/02_stakeholder.md`  
**Stand:** 17.11.2026 · Entwurf zur Prüfung durch den Projektverfasser  
**Status:** Anforderungserhebung; noch keine abschließende Freigabe von Funktionen oder Systemgrenzen

> **Endstand (09.12.2026):** Umgesetzt und getestet. Die Nachweise stehen in der [Traceability-Matrix](../03_traceability.md) und den [Akzeptanztests](../testing/03_akzeptanztests.md); der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Zweck und Abgrenzung

MatchDay soll die Organisation kleiner Hobby- und Amateurfußballturniere erleichtern. Im bisherigen Projektkonzept ist MatchDay als lokal nutzbare Webanwendung für eine Turnierleitung vorgesehen. Turnier, Mannschaften, Spielplan, Ergebnisse und Tabelle bilden den Kern. Die App wird nicht als öffentliches Online-Turnierportal geplant; eigene Benutzerkonten gehören bislang nicht zum ersten Release.

Dieses Dokument beschreibt, **wer betroffen ist (Stakeholder)**, **wer welche Aufgaben in der Anwendung übernimmt (Nutzerrollen)** und **aus welchen Blickwinkeln Anforderungen entstehen (Kontextfacetten)**. Grundlage sind das MatchDay-Projektkonzept, die offizielle Projektaufgabe und drei anonymisierte Interviews vom 17.11.2026. Aussagen aus Interviews sind Beobachtungen bzw. Wünsche; sie sind noch keine endgültigen Softwareanforderungen.

## 2. Stakeholder und ihre Interessen

| ID | Stakeholder | Interessen und Erwartungen | Beleg / Einordnung |
|---|---|---|---|
| ST-01 | Turnierorganisator bzw. Turnierleitung | Turnier und Mannschaften verwalten, Spielplan vorbereiten, Ergebnisse korrekt erfassen und Tabellenstand ohne manuelle Rechnung erhalten | Primäre Zielgruppe im Projektkonzept; INT-02: B1–B4, C2–C3 |
| ST-02 | Teilnehmende / Spieler | Übersicht über Begegnungen, Ergebnisse, Platzierung, Punkte und Tore; möglichst zeitnaher Informationsstand | INT-01: B4, E2/E5; INT-03: B4, E2/E5 |
| ST-03 | Zuschauer / interessierte Anwesende | Turnierstand und Ergebnisse verständlich ansehen | Im Projektkonzept vorgesehen; **nicht separat interviewt** |
| ST-04 | Projektverfasser / Entwickler | Realistischer Projektumfang, verständlicher Aufbau, dokumentierte Entscheidungen, nachvollziehbare Tests | Projektaufgabe und Projektkonzept; Stakeholder der Entwicklung, nicht eigene App-Nutzerrolle |
| ST-05 | Lehrender / Prüfer (Prof. Petersen) | Erfüllung der Lernziele und nachvollziehbare Artefakte: Anforderungen, Architektur, Entwurf, Code, Tests und Git-Historie | Offizielle Projektaufgabe; Stakeholder des Studienprojekts, nicht Nutzer der Turnierfunktion |

**Abgrenzung:** Sportverbände, Schiedsrichter und Vereinsverwaltungen können in größeren Wettbewerben relevant sein (INT-03: B2–B3), sind aber für den bisher geplanten lokalen MatchDay-MVP **keine eigenständigen aktiven Nutzerrollen**. Das wird in der weiteren Anforderungsanalyse geprüft.

## 3. Nutzerrollen und geplante Aufgaben

### NR-01 – Turnierleitung (primäre Nutzerrolle)

**Aufgabe:** Ein kleines Turnier organisieren und verwalten. Als bisherige Funktionskandidaten gelten: Turnier anlegen, Mannschaften erfassen, einen Liga-Spielplan erzeugen, Ergebnisse eingeben bzw. korrigieren und die automatisch aktualisierte Tabelle anzeigen. Diese Aufgaben sind im Projektkonzept vorgesehen und werden durch INT-02 (B1–B3, C2–C3, F1–F2) gestützt.

**Typische Nutzung:** Eine Person führt die Turnierverwaltung auf einem Gerät durch. Ob Ergebnisse während eines laufenden Spiels geändert werden sollen oder erst nach Abpfiff, bleibt zu entscheiden (INT-02: C2/D6).

### NR-02 – Teilnehmende und Zuschauer (sekundäre Nutzerrolle)

**Aufgabe:** Begegnungen, Ergebnisse und Tabellenstände einsehen. In der bisherigen ersten Version geschieht dies über die Anzeige am Gerät der Turnierleitung – **nicht** über eigene Nutzerkonten oder einen öffentlichen Live-Zugang. Quelle: Projektkonzept; Sichtbarkeitswünsche aus INT-01 (B4/E2) und INT-03 (B4/E5).

**Wichtig:** „Stakeholder“ und „Nutzerrolle“ sind nicht dasselbe. Der Lehrende ist zum Beispiel Stakeholder des Studienprojekts, nutzt aber die Turnierverwaltung nicht als eigene App-Rolle.

## 4. Kontextfacetten der Anforderungserhebung

| Facette | Leitfrage | MatchDay-Beispiele und Quellen |
|---|---|---|
| **Objektfacette** (fachliche Regeln) | Welche Regeln und Begriffe gelten im Turnier? | Liga/Jeder-gegen-jeden, 3/1/0-Punktesystem (INT-01/02/03: D4), Teamanzahl und ungerade Mannschaftszahl (D1–D2), Tordifferenz/Sortierung bei Gleichstand (D5) |
| **Nutzungsfacette** (Abläufe und Probleme) | Wie organisieren und erleben Menschen Turniere? | Papier oder Handy-Notizen (INT-01: B2; INT-02: B2), zeitaufwendige Tabellenberechnung (INT-01: B4/C3), Streit über Endstände und Spielpausen (INT-02: C2–C3) |
| **IT-Systemfacette** (technische Umgebung) | Auf welchen Geräten und unter welchen Bedingungen soll die App laufen? | Lokale Webanwendung und Datenerhalt im Browser sind Vorschläge des Konzepts; Befragte wünschen Nutzung auf Handy, Tablet oder PC (INT-01/02/03: E1). Verlässliches Internet kann am Turnierort nicht vorausgesetzt werden (E3). Technische Umsetzung noch festzulegen |
| **Entwicklungsfacette** (Projektvorgaben) | Wie muss das Studienprojekt entwickelt und dokumentiert werden? | Individuelle Umsetzung; Markdown im GitHub-Repository, nachvollziehbare IDs und Verknüpfungen zwischen Anforderungen, Entwurf, Code und Tests, Git-Historie und Releases; KI-Nutzung offenlegen (offizielle Projektaufgabe) |

## 5. Erkenntnisse aus den drei Interviews

| Interview | Perspektive | Wichtigster Beitrag |
|---|---|---|
| **INT-01** | Turnierteilnehmer (3 Turniere) | Manuelle Tabellenberechnung verzögert die Bekanntgabe; Ergebnisse können unklar sein, wenn sie nicht zeitnah erfasst werden (B4, C1–C3). |
| **INT-02** | Teilnehmer und Organisator eines Fußballkurses | Klare Regeln bei Punktgleichheit und ein gerechter Spielplan mit Pausen sind wichtig; automatische Tabelle und Spielplan werden priorisiert (C2–C3, F1–F2). |
| **INT-03** | Teilnehmer mit gelegentlicher Mitorganisation | Größere Turniere können anders ablaufen (K.-o.-System, Online-Portal); Übersicht und einfache Dateneingabe sind wichtig (B1–B4, C3, E2/E5). |

**Priorisierung als Hinweis, nicht als Entscheidung:** In der 100-Dollar-Methode erhielten „Tabelle automatisch berechnen“ durchschnittlich **21,0 $** und „Spielplan automatisch erzeugen“ **18,3 $**. Die Stichprobe umfasst nur drei Personen und ist nicht repräsentativ. Sie dient der späteren Begründung von Prioritäten.

## 6. Offene Entscheidungen aus Phase 1 und ihre Klärung

Die Spalte „Warum offen?“ zeigt den Stand der Erhebung. Die Entscheidungen fielen am 18.11.2026 und wurden in Phase 3 präzisiert (siehe [Anforderungen](05_anforderungen.md) §5 und [CR-01](../02_change-request.md)).

| ID | Thema | Warum offen? (Stand Erhebung) | Entscheidung |
|---|---|---|---|
| OFF-01 | Zulässige Mannschaftszahl | INT-01 nennt maximal 10, INT-02 maximal 20, INT-03 maximal 32 Teams (jeweils D1). Eine machbare MVP-Grenze muss festgelegt und begründet werden. | 4 bis 8 Mannschaften (REQ-05, D-05) |
| OFF-02 | Turniermodus | Liga/Jeder-gegen-jeden ist Kern des bisherigen Konzepts. Hin-/Rückrunde, Gruppenphase und K.-o.-Modus wurden genannt, sind jedoch noch keine freigegebenen Zusatzfunktionen (D3, F1). | Eine einfache Jeder-gegen-jeden-Liga mit Spielrunden (REQ-06, D-04); weitere Modi nicht im MVP |
| OFF-03 | Reihenfolge bei Punktgleichheit | Tordifferenz, Entscheidungsspiel und Karten wurden als unterschiedliche Möglichkeiten genannt (D5). Die Sortierregeln müssen eindeutig definiert werden. | Punkte → Tordifferenz → Tore; bei völliger Gleichheit gleicher Rang, alphabetisch angezeigt (REQ-12, D-01) |
| OFF-04 | Teamänderungen im laufenden Turnier | Verhalten bei Hinzufügen/Entfernen nach Spielplan- oder Ergebniserstellung ist noch zu bestimmen (INT-01/02: D7; Projektfahrplan). | Teams nach der Spielplanerstellung gesperrt (REQ-15) |
| OFF-05 | Geräte und Internet | Befragte wünschen mehrere Geräte; ursprüngliches Konzept beschreibt eine lokale Webanwendung. Festlegen, welche Bildschirmgrößen und Offline-Eigenschaften geprüft werden sollen (E1/E3). | Ein Gerät, offline nutzbar; Chrome und Edge bei 1366 × 768 (REQ-17, NFR-01) |
| OFF-06 | Umfang der Erfassung | Endergebnisse gegenüber Tor-für-Tor-Eingabe und individuelle Spielerstatistik: Wünsche variieren; Hobby-MVP soll klein bleiben (INT-01/02: C2/D8; INT-03: D8). | Nur Endstände; keine Spielerverwaltung im MVP (REQ-08, Priorisierung) |

## 7. Quellen und nächster Schritt

**Projektquellen:** Offizielle Projektaufgabe „Individuelles Softwareprojekt – vom Anforderungsdokument zum Release“ (WS 2026/27); MatchDay-Projektkonzept; MatchDay-Projektfahrplan.

**Interviewquellen im Repository:** [INT-01](erhebung/interview-01.md), [INT-02](erhebung/interview-02.md), [INT-03](erhebung/interview-03.md); [Gesamtauswertung](erhebung/interview-gesamtauswertung-fuer-claude.md).

**Nächster Schritt:** Der Projektverfasser überprüft dieses KI-unterstützt erstellte Dokument und entscheidet später im Rahmen der funktionalen/nichtfunktionalen Anforderungen, welche offenen Punkte in den MVP aufgenommen werden. Nach Prüfung wird die Datei im Repository als `docs/requirements/02_stakeholder.md` gespeichert und in `docs/05_ki-nutzung.md` dokumentiert.
