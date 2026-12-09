# Änderungsanforderung und Impact-Analyse – MatchDay

**ID:** CR-01  
**Projekt:** MatchDay · Software Engineering · WS 2026/27  
**Entscheidung:** 18.11.2026 · **Nachträgliche Dokumentation:** 28.11.2026  
**Status:** **Vollständig umgesetzt und geprüft** (Abschluss dokumentiert am 09.12.2026, Phase 6 / v0.9). Abschnitte 3 bis 5 zeigen den ursprünglichen Plan vom 28.11.2026 und daneben den tatsächlichen Stand.  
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

| Artefakt | Betroffenheit und notwendige Anpassung | Stand am 28.11.2026 | Umsetzung (Stand 09.12.2026) |
|---|---|---|---|
| `docs/requirements/01_vision.md` | Liga-MVP und bewusste Abgrenzung erkennbar halten | Bereits im bisherigen Text angelegt; beim Review prüfen | Liga-MVP und Abgrenzung in der Vision enthalten |
| `docs/requirements/03_ziele.md` | Ziele mit 4–8 Teams, stabilen Teamzuordnungen und Liga-Fokus verknüpfen | Nach Professorenfeedback überarbeitet; Konsistenz prüfen | Ziele Z1.1/Z1.2 mit 4–8 Teams und Teamsperre verknüpft |
| `docs/requirements/04_user-stories.md` | US-02/US-03 und Akzeptanzkriterien mit Teamsperre und 4–8 Teams abgleichen; frühere OFF-01/OFF-04 nicht mehr als offen darstellen | **Noch abzugleichen** | Abgeglichen: OFF-01/OFF-04 als bestätigt geführt; AK-02-04 (Sperre) und AK-03-04 (3/9 Teams) |
| `docs/requirements/05_anforderungen.md` | `REQ-05`: 4–8 Teams; `REQ-06`: genau eine Paarung pro Teampaar; `REQ-15`: Teamsperre nach Spielplanerstellung | Fachlich eingetragen; finale Konsistenzprüfung offen | REQ-05, REQ-06, REQ-15 verbindlich; ergänzt um D-05 (neunte Mannschaft schon beim Hinzufügen abgelehnt, 03.12.2026) |
| `docs/requirements/06_use-cases.md` | UC-02 und UC-03 müssen Teamänderungen/Sperre und Prüfung der Teamanzahl korrekt abbilden | Nach Professorenfeedback überarbeitet; prüfen | UC-02, UC-03, UC-11 bilden Sperre und Teamanzahl ab |
| `docs/requirements/09_priorisierung.md` | Priorität von `REQ-05`, `REQ-06`, `REQ-15` und Nicht-MVP-Abgrenzung überprüfen; die Interviewzahlen **nicht** verändern | **Noch abzugleichen** | REQ-05, REQ-06, REQ-15 als MUSS; Interviewzahlen unverändert |
| `docs/03_traceability.md` | `CR-01` → `REQ-05/06/15` → Use Cases → spätere Code-Module → Tests verknüpfen | **Datei/Zuordnung noch offen** | CR-01 → REQ → Entwurf → Code → Test in der Traceability-Matrix |
| `docs/architecture/`, `docs/design/` | Eine Ligaplanung vorsehen; Datenmodell und Schnittstellen müssen die Sperre nach Spielplanerstellung berücksichtigen | **Noch zu erstellen** | Komponenten SpielplanGenerator und Domänenvalidierung; Status `vorbereitung`/`spielplan_erstellt` im Klassendiagramm und Datenmodell; Spielplan-Ablauf |
| `src/` | Beim Programmieren zulässige Teamanzahl prüfen, Teams nach Spielplanerstellung sperren und Liga-Paarungen erzeugen | **Noch nicht implementiert** | `src/domain/konstanten.js` (`MIN_TEAMS` 4, `MAX_TEAMS` 8), `domaenen-validierung.js` (`pruefeTeamanzahl`, `pruefePlatzFuerMannschaft`, `pruefeTeamAenderung`), `spielplan-generator.js`, `src/app/turnier-service.js`, `src/ui/turnier-ansicht.js` (Knopf gesperrt, Hinweis nach Spielplan) |
| `tests/`, `docs/testing/` | Tests für gültige/ungültige Teamzahlen, Teamsperre, Paarungsanzahl und vorhandene Ergebnisse ableiten | **Noch nicht durchgeführt** | Unit-, Integrations- und Browser-Systemtests TC-05, TC-06, TC-15 bestanden (siehe §4) |
| `CHANGELOG.md`, `docs/05_ki-nutzung.md` | Änderung und KI-Unterstützung nachvollziehbar dokumentieren | Nach Umsetzung ergänzen | In CHANGELOG (v0.3, Phase 6) und KI-Nutzung dokumentiert |

**Keine Änderung nötig:** Die drei Interviewprotokolle und die bereits vom Professor positiv bewertete 100-Dollar-Auswertung bleiben unverändert. Der neue Umfang wird **aus den Interviews abgeleitet**, nicht nachträglich in Interviewantworten hineingeschrieben.

## 4. Prüffälle und Ergebnisse

Die am 28.11.2026 geplanten Prüffälle wurden in Phase 4 und 5 in die Testfälle TC-05, TC-06 und TC-15 übernommen und dort tatsächlich ausgeführt (Läufe im [Testprotokoll](testing/02_testprotokoll.md)).

| Prüffall | Erwartetes Ergebnis | Testfall und automatisierte Tests | Ergebnis |
|---|---|---|---|
| TC-CR01-01: Spielplan mit 3 Mannschaften | Abgelehnt; verständlicher Hinweis | TC-05: `domaenen-validierung.test.js`, `turnier-service.test.js`; Browser-Systemtest TC-05 (Knopf gesperrt) | bestanden |
| TC-CR01-02: Spielplan mit 4 Mannschaften | Genau 6 unterschiedliche Spiele | TC-06: `spielplan-generator.test.js`; Browser-Systemtest TC-06 | bestanden |
| TC-CR01-03: Spielplan mit 5 Mannschaften | Genau 10 unterschiedliche Spiele | TC-06: `spielplan-generator.test.js`, `turnier-ablauf.test.js`; Browser-Systemtest TC-06; manuell unter Windows (TL-20) | bestanden |
| TC-CR01-04: Spielplan mit 8 Mannschaften | Genau 28 unterschiedliche Spiele | TC-06: `spielplan-generator.test.js`; Browser-Systemtest TC-06 | bestanden |
| TC-CR01-05: 9 Mannschaften | Abgelehnt; verständlicher Hinweis | TC-05: neunte Mannschaft schon beim Hinzufügen abgelehnt (D-05), Generator lehnt 9 ab; Browser-Systemtest TC-05 | bestanden |
| TC-CR01-06: Teams nach dem Spielplan ändern | Nicht zulässig; Paarungen bleiben unverändert | TC-15: `domaenen-validierung.test.js`, `turnier-service.test.js`, `turnier-ablauf.test.js`; Browser-Systemtest TC-15 | bestanden |

Alle automatisierten Tests liefen bei Claude und beim Projektverantwortlichen unter Windows mit 199 von 199 bestanden (TL-26, TL-30); der Browser-Systemtest lief bei Claude (TL-24). Gegenproben an genau diesen Regeln, z. B. G-50 (keine Teamsperre beim Hinzufügen), G-54 (zweiter Spielplan) und G-65 (Spielplan-Knopf bei 3 Mannschaften aktiv), wurden erkannt.

## 5. Änderungsprozess und Umsetzungskontrolle

1. **Erkannt:** Interviews und Anforderungserhebung zeigten offene Regeln und unterschiedliche Wünsche.
2. **Analysiert:** Auswirkungen auf Liga-Spielplan, Teamverwaltung, Anforderungen, UML und spätere Tests betrachtet.
3. **Entschieden (18.11.2026):** Projektverfasser bestätigt 4–8 Teams, eine einfache Liga im MVP und Sperre für Teamänderungen nach Erstellung des Spielplans.
4. **Spezifiziert:** Die Entscheidungen sind in `REQ-05`, `REQ-06` und `REQ-15` sowie den überarbeiteten Use Cases verankert.
5. **Entworfen (Phase 2/3):** Komponenten, Klassendiagramm, Datenmodell (Status des Turniers) und Spielplan-Ablauf berücksichtigen Grenze und Sperre.
6. **Umgesetzt (Phase 4, Issues #24 bis #28, #49):** Prüfung der Teamanzahl, Sperre im Service und in der Oberfläche, Ligaspielplan. Ergänzt um D-05 (03.12.2026).
7. **Geprüft (Phase 5):** TC-05, TC-06 und TC-15 bestanden (§4).
8. **Abgeschlossen (09.12.2026):** Dokumentation in Traceability, CHANGELOG und KI-Nutzung.

**Abnahmekriterium für CR-01:** Erst wenn die zugehörigen Anforderungen in Architektur/Design, Code und Testfällen nachvollziehbar umgesetzt und erfolgreich geprüft sind, wird CR-01 als vollständig umgesetzt markiert. Ein gespeicherter Markdown-Eintrag allein reicht nicht. **Erfüllt:** Entwurf, Code und Tests sind in §3 und §4 nachgewiesen.

## 6. Abgrenzung zur Aufgabe vom 13.11.2026

Die schriftliche Projektaufgabe erwähnt eine am **13.11.2026** ausgegebene Änderungsanforderung und verlangt eine Impact-Analyse bis hin zum Test. Die Erklärung im Professorengespräch wurde vom Projektverfasser als allgemeiner Änderungsprozess verstanden. **CR-01 dokumentiert eine nachweisbar im eigenen Projekt getroffene Entscheidung vom 18.11.2026.** Ob zusätzlich ein konkreter, am 13.11. vorgegebener Änderungsinhalt abzubilden ist, bleibt im finalen Review zu verifizieren. CR-01 darf diesen möglichen Inhalt nicht stillschweigend ersetzen.

## 7. Quellen und Transparenz

- [Produktvision](requirements/01_vision.md) und [frühere User Stories](requirements/04_user-stories.md): frühe Produktabgrenzung bzw. ehemals offene Punkte OFF-01 und OFF-04.
- [Funktionale Anforderungen](requirements/05_anforderungen.md): verbindliche Regeln in REQ-05/06/15.
- [Use Cases](requirements/06_use-cases.md) und [Zielbaum](requirements/03_ziele.md): fachliche Folgeartefakte.
- Gesprächsentscheidungen des Projektverfassers vom 18.11.2026; Projektaufgabe Software Engineering WS 2026/27, Abschnitt zur Evolution/Änderungsanforderung.

**KI-Nutzung:** ChatGPT unterstützte beim Formulieren der rückblickenden Änderungsdokumentation und der Impact-Analyse. Die fachliche Entscheidung stammt vom Projektverfasser. Vor dem Commit prüft der Projektverfasser die korrekte historische Darstellung. **Keine Implementierung, keine Tests und keine Releases wurden dadurch ausgeführt.**
