# Änderungsanforderung und Impact-Analyse – MatchDay

**ID:** CR-01  
**Projekt:** MatchDay · Software Engineering · WS 2026/27  
**Entscheidung:** 18.11.2026 · **Nachträgliche Dokumentation:** 28.11.2026  
**Status:** Fachliche Entscheidung getroffen; Dokumentationsabgleich teilweise erfolgt; Implementierung und Tests noch offen  
**Art:** Präzisierung und Begrenzung des MVP-Umfangs (Change / Scope Clarification)  
**GitHub-Issue:** [#2 – Änderungsanforderung](https://github.com/osamaalhelo123/matchday/issues/2)

## 1. Anlass und Ausgangssituation

MatchDay ist eine kleine Anwendung zur Organisation von Hobby-Fußballturnieren. Aus den Interviews wurden unterschiedliche Wünsche und Turniergrößen bekannt. In älteren Arbeitsentwürfen waren insbesondere die **Teamobergrenze (OFF-01)** sowie die **Möglichkeit späterer Teamänderungen (OFF-04)** noch ungeklärt. Mehrere Turniermodi wurden als Ideen betrachtet, ohne dass ein K.-o.-Modus als verpflichtende MVP-Funktion zugesagt war.

**Wichtig für die Nachvollziehbarkeit:** Schon das frühe MatchDay-Projektkonzept stellte die einfache Liga in den Mittelpunkt und grenzte die K.-o.-Phase als Nicht-MVP ab. CR-01 behauptet deshalb **nicht**, dass eine zuvor fest zugesagte K.-o.-Funktion entfernt wurde. Die dokumentierte Änderung ist die **verbindliche Konkretisierung zuvor offener Regeln und des Release-Umfangs**.

## 2. Änderungswunsch und fachliche Entscheidung

Am **18.11.2026** wurden für den ersten lauffähigen Stand folgende Regeln entschieden:

| Bereich | Vorheriger Stand in frühen Arbeitsentwürfen | Beschlossener Stand für den Liga-MVP |
|---|---|---|
| Mannschaftszahl | Obergrenze noch offen; Interviewpartner nannten unterschiedliche Größen (OFF-01) | **4 bis 8 Mannschaften**, inklusive beider Grenzen |
| Teamänderungen | Verhalten nach Spielplanerstellung offen (OFF-04) | Teams können **vor** der Spielplanerstellung hinzugefügt, entfernt und umbenannt werden; **danach gesperrt** |
| Turniermodus | Ideen für verschiedene Turnierformen wurden diskutiert; Liga war bereits Kern der Produktidee | **Eine einfache Jeder-gegen-jeden-Liga** als verbindlicher MVP-Umfang; **keine** Rückrunde oder K.-o.-Phase als Pflicht |

**Begründung:** Kleine Hobbyturniere (in Interviews häufig vier bis fünf Teams) benötigen vor allem einen übersichtlichen Spielplan und eine korrekte Tabelle. Eine Begrenzung auf die Kernfunktionen reduziert Entwicklungs- und Testaufwand. Eine nachträgliche Änderung von Teams könnte bestehende Paarungen und Ergebnisse widersprüchlich machen.

**Priorität:** MUSS für den Liga-MVP. Zusätzliche Modi bleiben reine Zukunftsideen und sind keine zugesagten Anforderungen.

## 3. Impact-Analyse: Welche Artefakte sind betroffen?

| Artefakt | Betroffenheit und notwendige Anpassung | Stand am 28.11.2026 |
|---|---|---|
| `docs/requirements/vision.md` | Liga-MVP und bewusste Abgrenzung erkennbar halten | Bereits im bisherigen Text angelegt; beim Review prüfen |
| `docs/requirements/ziele.md` | Ziele mit 4–8 Teams, stabilen Teamzuordnungen und Liga-Fokus verknüpfen | Nach Professorenfeedback überarbeitet; Konsistenz prüfen |
| `docs/requirements/user-stories.md` | US-02/US-03 und Akzeptanzkriterien mit Teamsperre und 4–8 Teams abgleichen; frühere OFF-01/OFF-04 nicht mehr als offen darstellen | **Noch abzugleichen** |
| `docs/requirements/anforderungen.md` | `REQ-05`: 4–8 Teams; `REQ-06`: genau eine Paarung pro Teampaar; `REQ-15`: Teamsperre nach Spielplanerstellung | Fachlich eingetragen; finale Konsistenzprüfung offen |
| `docs/requirements/use-cases.md` | UC-02 und UC-03 müssen Teamänderungen/Sperre und Prüfung der Teamanzahl korrekt abbilden | Nach Professorenfeedback überarbeitet; prüfen |
| `docs/requirements/priorisierung.md` | Priorität von `REQ-05`, `REQ-06`, `REQ-15` und Nicht-MVP-Abgrenzung überprüfen; die Interviewzahlen **nicht** verändern | **Noch abzugleichen** |
| `docs/traceability.md` | `CR-01` → `REQ-05/06/15` → Use Cases → spätere Code-Module → Tests verknüpfen | **Datei/Zuordnung noch offen** |
| `docs/architecture/`, `docs/design/` | Eine Ligaplanung vorsehen; Datenmodell und Schnittstellen müssen die Sperre nach Spielplanerstellung berücksichtigen | **Noch zu erstellen** |
| `src/` | Beim Programmieren zulässige Teamanzahl prüfen, Teams nach Spielplanerstellung sperren und Liga-Paarungen erzeugen | **Noch nicht implementiert** |
| `tests/`, `docs/testing/` | Tests für gültige/ungültige Teamzahlen, Teamsperre, Paarungsanzahl und vorhandene Ergebnisse ableiten | **Noch nicht durchgeführt** |
| `CHANGELOG.md`, `docs/ki-nutzung.md` | Änderung und KI-Unterstützung nachvollziehbar dokumentieren | Nach Umsetzung ergänzen |

**Keine Änderung nötig:** Die drei Interviewprotokolle und die bereits vom Professor positiv bewertete 100-Dollar-Auswertung bleiben unverändert. Der neue Umfang wird **aus den Interviews abgeleitet**, nicht nachträglich in Interviewantworten hineingeschrieben.

## 4. Geplante Prüffälle (noch keine Testergebnisse)

| Künftige Test-ID | Prüffall | Erwartetes Ergebnis |
|---|---|---|
| TC-CR01-01 | Mit 3 Mannschaften Spielplan anlegen | Abgelehnt; verständlicher Hinweis |
| TC-CR01-02 | Mit 4 Mannschaften Spielplan anlegen | Genau 6 unterschiedliche Spiele |
| TC-CR01-03 | Mit 5 Mannschaften Spielplan anlegen | Genau 10 unterschiedliche Spiele |
| TC-CR01-04 | Mit 8 Mannschaften Spielplan anlegen | Genau 28 unterschiedliche Spiele |
| TC-CR01-05 | Mit 9 Mannschaften Spielplan anlegen | Abgelehnt; verständlicher Hinweis |
| TC-CR01-06 | Nach Spielplanerstellung Team hinzufügen, umbenennen oder entfernen | Änderungen nicht zulässig; bestehende Paarungen bleiben unverändert |

Die IDs sind **geplante Testkennungen**. Die Tests gelten erst nach tatsächlicher Durchführung und Dokumentation als bestanden.

## 5. Änderungsprozess und Umsetzungskontrolle

1. **Erkannt:** Interviews und Anforderungserhebung zeigten offene Regeln und unterschiedliche Wünsche.
2. **Analysiert:** Auswirkungen auf Liga-Spielplan, Teamverwaltung, Anforderungen, UML und spätere Tests betrachtet.
3. **Entschieden (18.11.2026):** Projektverfasser bestätigt 4–8 Teams, eine einfache Liga im MVP und Sperre für Teamänderungen nach Erstellung des Spielplans.
4. **Spezifiziert:** Die Entscheidungen sind in `REQ-05`, `REQ-06` und `REQ-15` sowie den überarbeiteten Use Cases verankert.
5. **Noch offen:** Konsistenzprüfung der User Stories/Priorisierung, Architektur und Design, Implementierung, Tests, Traceability und Dokumentation des tatsächlichen Ergebnisses.

**Abnahmekriterium für CR-01:** Erst wenn die zugehörigen Anforderungen in Architektur/Design, Code und Testfällen nachvollziehbar umgesetzt und erfolgreich geprüft sind, wird CR-01 als vollständig umgesetzt markiert. Ein gespeicherter Markdown-Eintrag allein reicht nicht.

## 6. Abgrenzung zur Aufgabe vom 13.11.2026

Die schriftliche Projektaufgabe erwähnt eine am **13.11.2026** ausgegebene Änderungsanforderung und verlangt eine Impact-Analyse bis hin zum Test. Die Erklärung im Professorengespräch wurde vom Projektverfasser als allgemeiner Änderungsprozess verstanden. **CR-01 dokumentiert eine nachweisbar im eigenen Projekt getroffene Entscheidung vom 18.11.2026.** Ob zusätzlich ein konkreter, am 13.11. vorgegebener Änderungsinhalt abzubilden ist, bleibt im finalen Review zu verifizieren. CR-01 darf diesen möglichen Inhalt nicht stillschweigend ersetzen.

## 7. Quellen und Transparenz

- [Produktvision](requirements/vision.md) und [frühere User Stories](requirements/user-stories.md): frühe Produktabgrenzung bzw. ehemals offene Punkte OFF-01 und OFF-04.
- [Funktionale Anforderungen](requirements/anforderungen.md): verbindliche Regeln in REQ-05/06/15.
- [Use Cases](requirements/use-cases.md) und [Zielbaum](requirements/ziele.md): fachliche Folgeartefakte.
- Gesprächsentscheidungen des Projektverfassers vom 18.11.2026; Projektaufgabe Software Engineering WS 2026/27, Abschnitt zur Evolution/Änderungsanforderung.

**KI-Nutzung:** ChatGPT unterstützte beim Formulieren der rückblickenden Änderungsdokumentation und der Impact-Analyse. Die fachliche Entscheidung stammt vom Projektverfasser. Vor dem Commit prüft der Projektverfasser die korrekte historische Darstellung. **Keine Implementierung, keine Tests und keine Releases wurden dadurch ausgeführt.**
