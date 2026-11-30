# Traceability-Matrix – MatchDay

**Stand:** 30.11.2026  
**Status:** **Fachliche Traceability aus v0.1 ergänzt um die freigegebene Architektur aus Phase 2; keine implementierten oder bestandenen Tests**  
**Ablage:** `docs/traceability.md`

## 1. Zweck und Leseregel

Diese Matrix verbindet **Ziele → User Stories → Anforderungen → Use Cases → später Code und Tests**. Sie erfüllt zunächst die *fachliche Vor-Traceability*. Die Architekturentscheidungen aus Phase 2 sind in Abschnitt 5 verknüpft. Konkrete Entwurfsmodule, tatsächlich implementierter Code und ausgeführte Tests werden in den folgenden Phasen ergänzt. Die `TC-xx`-Kennungen unten sind **reservierte Vorschläge**, keine vorhandenen Testdateien oder Ergebnisse.

Die ursprünglichen Interviews `INT-01` bis `INT-03` bleiben unverändert; detaillierte Interview-/Quellenbezüge befinden sich in [`requirements/anforderungen.md`](requirements/anforderungen.md) und [`requirements/priorisierung.md`](requirements/priorisierung.md).

## 2. Funktionale Anforderungen

| Anforderung | Ziel | Story | Use Case(s) | Geplanter Test | Prüfgegenstand |
|---|---|---|---|---|---|
| REQ-01 | Z1 | US-01 | UC-01 | **TC-01 (geplant)** | Turniernamen gültig/leer |
| REQ-02 | Z1.1 | US-02 | UC-02 | **TC-02 (geplant)** | Team hinzufügen / Doppelname abweisen |
| REQ-03 | Z1.1 | US-02 | UC-02 | **TC-03 (geplant)** | Team vor Spielplan umbenennen |
| REQ-04 | Z1.1 | US-02 | UC-02 | **TC-04 (geplant)** | Team vor Spielplan entfernen |
| REQ-05 | Z1.1 | US-03 | UC-03 / UC-11 | **TC-05 (geplant)** | 4 und 8 zulässig; 3 und 9 unzulässig |
| REQ-06 | Z1 / Z2.1 | US-03 | UC-03 | **TC-06 (geplant)** | 4→6, 5→10, 8→28 Paarungen |
| REQ-07 | Z2.1 | US-08 | UC-06 | **TC-07 (geplant)** | Spielplan vollständig anzeigen |
| REQ-08 | Z2.2 | US-04 | UC-04 / UC-08 / UC-10 | **TC-08 (geplant)** | 0:0 gültig; -1 / 1,5 / leer ungültig |
| REQ-09 | Z2.2 | US-05 | UC-05 / UC-08 / UC-09 | **TC-09 (geplant)** | 2:1 zu 1:1 korrigieren |
| REQ-10 | Z3.1 | US-06 | UC-09 | **TC-10 (geplant)** | 3/1/0; nicht gewertete Spiele zählen nicht |
| REQ-11 | Z3.1 | US-06 | UC-09 | **TC-11 (geplant)** | SP/S/U/N/T/GT/TD/PKT berechnen |
| REQ-12 | Z3.2 | US-07 | UC-06 / UC-09 | **TC-12 (geplant)** | Sortierung, geteilter Platz bei Gleichheit |
| REQ-13 | Z3 | US-06 / US-08 | UC-06 / UC-09 | **TC-13 (geplant)** | Tabelle nach Ergebnis sofort aktualisieren |
| REQ-14 | Z4.1 | US-09 | UC-07 | **TC-14 (geplant)** | Neuladen und Neuöffnen im selben Browser |
| REQ-15 | Z1.2 | US-02 | UC-02 / UC-03 | **TC-15 (geplant)** | Nach Spielplan keine Teamänderung |
| REQ-16 | Z4 | US-08 | UC-06 | **TC-16 (geplant)** | Anzeige ohne Anmeldung |
| REQ-17 | Z4 | US-09 | UC-07 | **TC-17 (geplant)** | Lokaler Ablauf ohne Internet |

## 3. Qualitätsanforderungen

| Anforderung | Ziel | Berührte Use Cases | Geplanter Test | Prüfgegenstand |
|---|---|---|---|---|
| NFR-01 | Z4.2 | UC-01–UC-07 | **TC-18 (geplant)** | Chrome/Edge, 1366×768 px |
| NFR-02 | Z4 | UC-04/05/09 | **TC-19 (geplant)** | Tabelle ≤2s bei 8 Teams |
| NFR-03 | Z4.2 | UC-04 | **TC-20 (geplant)** | Ergebnis ≤60s, 3 Versuche |

## 4. Change Request und betroffene Anforderungen

| Änderungsdokument | Entscheidung | Betroffene REQ | Betroffene Use Cases | Geplante Tests | Stand |
|---|---|---|---|---|---|
| [`CR-01`](change-request.md) | 4–8 Teams, einfache Liga, Sperre nach Spielplan | REQ-05, REQ-06, REQ-15 | UC-02, UC-03, UC-11 | TC-05, TC-06, TC-15 | Fachlich spezifiziert; Code und Tests ausstehend |

Der mögliche **separate Änderungsauftrag vom 13.11.2026** ist noch nicht konkret nachgewiesen und kann zusätzliche Einträge erfordern.

## 5. Architekturverknüpfungen aus Phase 2 (Stand 30.11.2026)

**Architekturfreigabe:** Die folgenden Entscheidungen wurden vom Projektverantwortlichen am 30.11.2026 nach eigener Prüfung als fachlicher Entwurfsstand bestätigt. Sie sind **noch nicht implementiert oder praktisch getestet**.

- **[ADR-01](architecture/adr/ADR-01-schichtenarchitektur.md):** Modularer Monolith mit Schichtenarchitektur (UI, Anwendungssteuerung, Domänenlogik, Speicheradapter).
- **[ADR-02](architecture/adr/ADR-02-lokale-speicherung.md):** Lokale Browser-Speicherung (`localStorage`) hinter einer Repository-Schnittstelle.
- **[ADR-03](architecture/adr/ADR-03-javascript-ohne-framework.md):** HTML, CSS und JavaScript mit ES-Modulen ohne verpflichtendes Framework.

Die übergeordneten Architekturartefakte sind [Architekturstil](architecture/architekturstil.md), [Komponenten/Schnittstellen](architecture/komponenten.md), [Qualitätsszenarien](architecture/qualitaetsszenarien.md), [Verteilung](architecture/verteilung.md) sowie die ausführliche [ADR↔NFR-Zuordnung](architecture/adr-nfr-mapping.md).

### 5.1 Funktionale Anforderungen → ADR und Architekturkomponenten

| Anforderung(en) | Architekturentscheidung(en) | Geplante verantwortliche Komponente(n) / Begründung |
|---|---|---|
| **REQ-01** Turnier anlegen | ADR-01, ADR-03 | UI + Anwendungssteuerung + Eingabevalidierung |
| **REQ-02–04** Teams anlegen, umbenennen, entfernen | ADR-01 | UI + Anwendungssteuerung / Domänenvalidierung |
| **REQ-05–06** Teamgrenzen und Ligaspielplan | ADR-01 | **SpielplanGenerator** und Domänenvalidierung unabhängig vom Browser |
| **REQ-07** Spielplan anzeigen | ADR-01, ADR-03 | UI liest den von der Anwendungssteuerung bereitgestellten Spielplan |
| **REQ-08–09** Endstand eingeben / korrigieren | ADR-01, ADR-02 | UI + Validierung + Anwendungssteuerung; Ergebnis über Repository speichern |
| **REQ-10–13** Punkte, Statistiken, Sortierung, Aktualisierung | ADR-01 | **TabellenRechner** als separat testbare Domänenlogik; UI zeigt berechnete Daten |
| **REQ-14** Turnierdaten erhalten | ADR-02 | **TurnierRepository / LocalStorageAdapter**, Laden und Speichern |
| **REQ-15** Teams nach Spielplan sperren | ADR-01 | Anwendungssteuerung / Domänenvalidierung erzwingt die Regel, nicht nur UI |
| **REQ-16** Keine Anmeldung | ADR-03 | Lokale Browseroberfläche ohne Login-Backend |
| **REQ-17** Offline-Nutzung | ADR-02, ADR-03 | Lokale Ressourcen und Datenspeicherung ohne externe Laufzeit-Dienste |

**Hinweis:** Diese Komponentennamen sind ein Architekturentwurf, **keine nachgewiesenen JavaScript-Dateien**. Die wirklichen Pfade werden in Phase 3/4 ergänzt.

### 5.2 Nichtfunktionale Anforderungen → ADR, Qualitätsszenario und Test-ID

| Anforderung | Architekturentscheidung(en) | Qualitätsszenario | Geplanter Test aus Abschnitt 3 | Stand |
|---|---|---|---|---|
| **NFR-01** Browser-Kompatibilität | ADR-01, ADR-03 | [QS-01](architecture/qualitaetsszenarien.md) | **TC-18**: Chrome / Edge, 4 Teams | Noch nicht ausgeführt |
| **NFR-02** Reaktionszeit | ADR-01, ADR-02 | [QS-02](architecture/qualitaetsszenarien.md) | **TC-19**: 8 Teams, 5 Änderungen, ≤ 2 s | Noch nicht ausgeführt |
| **NFR-03** Bedienbarkeit | ADR-01, ADR-03 | [QS-03](architecture/qualitaetsszenarien.md) | **TC-20**: 3 Endstände, je ≤ 60 s | Noch nicht ausgeführt |

Die früheren **NFR-04 bis NFR-07** sind seit dem Professorenfeedback **keine aktiven Qualitätsanforderungen** mehr. Datenerhalt und Offline-Nutzung sind weiterhin als **REQ-14 / REQ-17** nachvollziehbar.

### 5.3 Was für die vollständige Traceability noch fehlt

| Nachweis | Stand / nächster Schritt |
|---|---|
| Architekturentscheidungen und Komponentendiagramm | **Dokumentiert und fachlich bestätigt**; siehe Links oben |
| Detailentwurf (Klassen, Datenmodell, Abläufe) | **Noch offen** – Phase 3; echte Entwurfsartefakte verlinken |
| Implementierung / JavaScript-Module unter `src/` | **Noch offen** – Phase 4; reale Dateipfade und Commits ergänzen |
| Unit-, Integrations-, Akzeptanztests unter `tests/` | **Noch offen** – Phase 5; TC-IDs auf echte Tests und Testergebnisse abbilden |
| Release-Tags | `v0.1` wurde laut Projektstand erstellt; vor `v0.2` die Dokumente und tatsächlichen Git-Tags prüfen |

## 6. Prüfregeln und Status

- **Vollständigkeit:** Alle **17 aktiven REQ-IDs** und alle **3 aktiven NFR-IDs** sind in den Tabellen enthalten. Die früheren NFR-04 bis NFR-07 sind nach fachlicher Korrektur nicht mehr aktiv; RB-04 entfiel zugunsten von REQ-15.
- **Verlinkung:** Vor jeder weiteren Versionsmarkierung die identischen IDs in `requirements/user-stories.md`, `requirements/priorisierung.md` und `requirements/use-cases.md` kontrollieren.
- **Tests:** Alle TC-IDs sind **Planungskennungen**. Keine Testdurchführung und kein Testbestehen werden behauptet.
- **Änderungen:** Neue Anforderungen erhalten eine neue ID und müssen über Ziel, Entwurf, Code und Test fortgeschrieben werden; IDs werden nicht stillschweigend umgedeutet.

**Freigabe Phase 2:** Die ADR-Inhalte wurden vom Projektverantwortlichen geprüft und bestätigt. Die Umsetzung und die Testnachweise bleiben ausdrücklich offen; nach Phase 3/4/5 wird diese Matrix fortgeschrieben.
