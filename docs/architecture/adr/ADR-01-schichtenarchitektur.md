# ADR-01 – Modularer Monolith mit Schichtenarchitektur

**Status:** Vorgeschlagen · **Datum:** 30.11.2026 · **Verfasser:** MatchDay-Projekt (Architekturentwurf mit KI-Unterstützung)

## Kontext

MatchDay ist eine kleine lokale Liga-Webanwendung. Die Universität verlangt nachvollziehbaren modularen Code sowie die Zuordnung von Anforderungen zu Architektur, Code und Tests. **REQ-05–REQ-13** enthalten Fachlogik, die nicht an die Oberfläche gekoppelt sein sollte. **NFR-02** fordert eine sichtbare Aktualisierung ≤ 2 s bei maximal 8 Teams.

## Alternativen

- Einzige große JavaScript-Datei (Ein-Datei-Monolith).
- Modularer Monolith mit Schichten.
- MVC als übergeordnetes Muster.
- Client-Server-Backend mit Datenbank.

## Entscheidung und Begründung

**Vorgeschlagen:** Ein modularer Monolith mit UI-, Anwendungs-, Domänen- und Persistenzschicht. Die Spielplan- und Tabellenfunktionen verwenden reine Daten und sind separat testbar. Datenzugriff geschieht ausschließlich über einen Repository-Vertrag. Kein eigenes Server-Backend.

## Positive Konsequenzen

- Gute Nachvollziehbarkeit und Testbarkeit von REQ-05–13.
- Browseransicht und Fachlogik lassen sich unabhängig ändern.
- Keine externen Anfragen für die Tabellenberechnung (unterstützt NFR-02, REQ-17).

## Negative Konsequenzen / Risiken

- Mehr Module, Schnittstellen und anfänglicher Strukturierungsaufwand als bei einer einzigen Datei.
- Für eine sehr kleine Anwendung besteht das Risiko unnötiger Abstraktion.
- Änderungen an Datenformaten erfordern abgestimmte Anpassungen mehrerer Module.

## Geplanter Nachweis

- **QS-02 / NFR-02:** Ergebnisänderung und Tabelle bei 8 Teams ≤ 2 s sichtbar.
- **Phase 3:** Modul-/Klassendiagramm entsprechend der gewählten Verantwortlichkeiten.
- **Phase 4/5:** Unit-Tests für Spielplan und Tabellenberechnung, Integrationstest Ergebnis → Speicherung → Tabelle.
