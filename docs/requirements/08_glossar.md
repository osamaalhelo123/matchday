# Glossar – MatchDay

**Projekt:** MatchDay · Software Engineering · WS 2026/27  
**Stand:** 20.11.2026 · **Status:** Phase 1 – Entwurf zur Prüfung  
**Ablage:** `docs/requirements/08_glossar.md`

> **Endstand (09.12.2026):** Umgesetzt und getestet. Die Nachweise stehen in der [Traceability-Matrix](../03_traceability.md) und den [Akzeptanztests](../testing/03_akzeptanztests.md); der Status oben gibt den Stand zum angegebenen Datum wieder.

## Zweck

Dieses Glossar legt zentrale Begriffe eindeutig fest, damit Interviews, Anforderungen, Use Cases, Design und Tests dieselben Ausdrücke verwenden. Die Definitionen beschreiben den **festgelegten Liga-MVP**; Optionen werden ausdrücklich als solche gekennzeichnet.

## A. Turnier und Spielbetrieb

| Begriff | Bedeutung für MatchDay |
|---|---|
| **Liga-Modus** | Turnierform, in der alle Mannschaften Punkte in einer gemeinsamen Tabelle sammeln. In MatchDay ist dies der einzige verbindliche Modus der ersten Version. |
| **Einfachrunde / Jeder gegen jeden** | Jedes unterschiedliche Mannschaftspaar spielt genau einmal gegeneinander; bei n Mannschaften gibt es n × (n − 1) / 2 Begegnungen. |
| **Turnier** | Zusammengehörige Veranstaltung mit einem Namen, einer Liste von Mannschaften, einem Spielplan und den zugehörigen Ergebnissen. |
| **Mannschaft / Team** | Teilnehmende Gruppe mit einem im Turnier eindeutigen Namen. MatchDay unterstützt im MVP 4 bis 8 Mannschaften. |
| **Spielplan** | Auflistung aller erzeugten Begegnungen eines Turniers, unabhängig davon, ob bereits Ergebnisse erfasst wurden. |
| **Begegnung / Spiel** | Ein Spiel zwischen genau zwei verschiedenen Mannschaften aus demselben Turnier. |
| **Endstand / Ergebnis** | Abschließende Torzahlen beider Mannschaften, z. B. 2:1. Erfasst werden nur nichtnegative ganze Zahlen. |
| **Ungewertetes Spiel** | Begegnung ohne gespeicherten Endstand; zählt nicht als absolviertes Spiel und beeinflusst die Tabellenwerte nicht. |
| **Gewertetes Spiel** | Begegnung mit gespeichertem gültigem Endstand, auch 0:0; fließt in die Tabelle ein. |
| **Korrektur** | Ersetzen eines bereits gespeicherten Endstands. Danach werden betroffene Tabellenwerte aus den aktuellen Ergebnissen neu berechnet. |
| **Mannschaftssperre** | Nach Erzeugung des Spielplans dürfen Mannschaften nicht mehr hinzugefügt, entfernt oder umbenannt werden. |
| **K.-o.-Modus / Turnierbaum** | Turnierform, in der Gewinner in die nächste Runde aufsteigen. Gehört nicht zum verbindlichen MatchDay-MVP; höchstens spätere Erweiterung. |

## B. Ligatabelle und Berechnung

| Begriff | Bedeutung für MatchDay |
|---|---|
| **Ligatabelle / Rangliste** | Übersicht aller Mannschaften mit Spiel- und Torstatistik, Punkten und Platzierung. |
| **SP – Spiele** | Anzahl der gewerteten Begegnungen einer Mannschaft. |
| **S – Siege** | Anzahl der gewerteten Spiele, in denen eine Mannschaft mehr Tore erzielt hat als der Gegner. |
| **U – Unentschieden** | Anzahl der gewerteten Spiele, die mit gleicher Torzahl für beide Mannschaften enden. |
| **N – Niederlagen** | Anzahl der gewerteten Spiele, in denen eine Mannschaft weniger Tore erzielt hat als der Gegner. |
| **T – Tore** | Summe der von einer Mannschaft in gewerteten Spielen erzielten Tore. |
| **GT – Gegentore** | Summe der von einer Mannschaft in gewerteten Spielen erhaltenen Tore. |
| **TD – Tordifferenz** | Tore (T) minus Gegentore (GT); kann positiv, null oder negativ sein. |
| **PKT – Punkte** | Tabellenpunkte: 3 für einen Sieg, 1 für ein Unentschieden, 0 für eine Niederlage. |
| **Tabellenreihenfolge** | Absteigende Sortierung zuerst nach PKT, bei Gleichheit nach TD, dann nach T. |
| **Geteilter Tabellenplatz** | Sind PKT, TD und T bei zwei oder mehr Teams gleich, haben sie denselben Rang; es gibt kein automatisches Entscheidungsspiel. |

## C. Nutzung, Technik und Software Engineering

| Begriff | Bedeutung für MatchDay |
|---|---|
| **Turnierleitung** | Primäre Nutzerrolle: richtet das Turnier ein, erstellt den Spielplan und erfasst oder korrigiert Ergebnisse. |
| **Teilnehmende / Zuschauer** | Personen, die den Turnierstand auf dem Gerät der Turnierleitung ansehen; im MVP keine eigenen Konten oder Live-Zugänge. |
| **Lokale Webanwendung** | Anwendung, die im Browser auf dem verwendeten Gerät läuft und für ihre Kernfunktionen keinen öffentlichen Online-Dienst benötigt. |
| **Lokale Speicherung** | Erhalt von Turnier, Mannschaften, Spielplan und Ergebnissen im gleichen Browser nach erneutem Öffnen, solange lokale Daten nicht gelöscht werden. Die konkrete Technik wird in der Architekturphase festgelegt. |
| **MVP (Minimum Viable Product)** | Bewusst klein gehaltene, funktionsfähige erste Version von MatchDay mit Liga, Spielplan, Ergebnissen, Tabelle und Datenerhalt. |
| **Stakeholder** | Person oder Gruppe, die die Entwicklung beeinflusst, die App nutzt oder von ihr betroffen ist. |
| **Epic** | Übergeordneter Funktionsbereich, der mehrere zusammengehörige User Stories bündelt. |
| **User Story (US-xx)** | Nutzerwunsch im Format „Als [Rolle] möchte ich [Funktion], damit [Nutzen]“. |
| **Akzeptanzkriterium (AK-xx-xx)** | Überprüfbare Bedingung, an der die Erfüllung einer User Story gemessen wird. |
| **Use Case (UC-xx)** | Beschreibung eines Anwendungsablaufs mit Akteur, Auslöser, Vorbedingungen, Schritten und Alternativen. |
| **Funktionale Anforderung (REQ-xx)** | Prüfbare Aussage darüber, welche Funktion MatchDay bereitstellen muss. |
| **Nichtfunktionale Anforderung (NFR-xx)** | Prüfbare Qualitätseigenschaft wie Reaktionszeit, Bedienbarkeit oder Zuverlässigkeit. |
| **Randbedingung (RB-xx)** | Verbindliche Einschränkung des Projekts, z. B. lokale Nutzung oder Markdown-Dokumentation. |
| **Traceability** | Nachvollziehbare Verbindung zwischen Quelle, Anforderung, Entwurf, Programmcode und Testfall. |
| **MoSCoW** | Priorisierung nach Muss, Soll, Kann und vorerst nicht vorgesehen (Won’t). |
| **Member Checking** | Befragte Person prüft und bestätigt, ob ihre wichtigsten Interviewaussagen korrekt zusammengefasst wurden. |

## Verbindliche Begriffs- und Abgrenzungsregeln

- **4–8 Teams** ist die zulässige Mannschaftszahl bei Erzeugung des Liga-Spielplans.
- **Einfachrunde:** Jede Paarung genau einmal; bei 4 Teams entstehen 6, bei 5 Teams 10 und bei 8 Teams 28 Spiele.
- **0:0 ist ein gewertetes Unentschieden**; ein Spiel **ohne Ergebnis** ist ungewertet. Diese Fälle dürfen nicht verwechselt werden.
- **Tabellenplatz:** Punkte → Tordifferenz → erzielte Tore; bei völliger Gleichheit geteilter Rang, kein automatisches Entscheidungsspiel.
- **Teamänderungen** sind nur vor der Spielplanerstellung zulässig.
- **K.-o.-Modus** gehört nicht zum verbindlichen MVP.

## Quellen und Geltung

- [Detaillierte Anforderungen](05_anforderungen.md): vor allem REQ-01 bis REQ-16 und die bestätigten Entscheidungen vom 18.11.2026.
- [User Stories](04_user-stories.md), [Use Cases](06_use-cases.md), [Nichtfunktionale Anforderungen](07_nichtfunktional.md).
- [Interviewauswertung](erhebung/interview-gesamtauswertung-fuer-claude.md) (INT-01 bis INT-03) und [Stakeholder](02_stakeholder.md).
- Offizielle Projektaufgabe, WS 2026/27, insbesondere Anforderungen an nachvollziehbare Dokumentation und eindeutige IDs.

**Hinweis:** Fachliche Definitionen sind Vereinheitlichungen für das Projekt, keine wörtlichen Interviewzitate. Bei späteren Änderungen werden Glossar, Anforderungen und Tests konsistent aktualisiert.
