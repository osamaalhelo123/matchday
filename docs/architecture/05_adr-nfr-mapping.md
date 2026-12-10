# MatchDay – Zuordnung Architekturentscheidungen zu Qualitätsanforderungen

**Stand:** 30.11.2026 · **Status:** Architekturentwurf  
**Quelle:** [`04_qualitaetsszenarien.md`](04_qualitaetsszenarien.md), [`../requirements/07_nichtfunktional.md`](../requirements/07_nichtfunktional.md).

> **Endstand (09.12.2026):** So implementiert und getestet; die Zuordnung zum Code steht in [Komponenten](02_komponenten.md) §2 und der [Traceability-Matrix](../03_traceability.md) §3, die Messwerte zu QS-01 bis QS-03 im [Testbericht](../testing/04_testbericht.md). Der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. ADR ↔ aktive NFR

| Qualitätsanforderung | Architekturentscheidung | Warum unterstützt die Entscheidung das Qualitätsziel? | Prüfplan |
|---|---|---|---|
| **NFR-01** Portabilität (Anpassbarkeit) | [ADR-03](adr/ADR-03-javascript-ohne-framework.md), [ADR-01](adr/ADR-01-schichtenarchitektur.md) | Standard-Browsertechniken und klar getrennte UI erleichtern Tests in Chrome und Edge. | **QS-01**, vollständiger 4-Team-Ablauf in beiden Browsern. |
| **NFR-02** Reaktionszeit | [ADR-01](adr/ADR-01-schichtenarchitektur.md), [ADR-02](adr/ADR-02-lokale-speicherung.md) | Tabellenberechnung bleibt lokal und synchron auf kleiner Datenmenge; keine externen Serviceaufrufe. | **QS-02**, 5 Änderungen bei 8 Teams, Anzeige jeweils ≤ 2 s. |
| **NFR-03** Usability (Bedienbarkeit) | [ADR-01](adr/ADR-01-schichtenarchitektur.md), [ADR-03](adr/ADR-03-javascript-ohne-framework.md) | UI kann unabhängig von Sportlogik einfach gestaltet und getestet werden. | **QS-03**, drei Endstände jeweils ≤ 60 s. |

## 2. Verknüpfungen zu funktionalen Anforderungen – nicht als NFR ausgeben

| Funktionale Anforderung | Entscheidung | Umsetzungsidee |
|---|---|---|
| **REQ-05/06** Mannschaftszahl / Spielplan | ADR-01 | SpielplanGenerator als separat prüfbare Domänenfunktion. |
| **REQ-08–13** Ergebnisse / Tabelle | ADR-01 | Validierung und TabellenRechner getrennt von DOM. |
| **REQ-14** Datenerhalt | ADR-02 | Lokaler Browser-Speicher über Repository-Vertrag. |
| **REQ-15** Teamsperre | ADR-01 | Zentrale Geschäftsregel in Anwendungssteuerung. |
| **REQ-16/17** Kein Login / offline | ADR-03 und [`03_verteilung.md`](03_verteilung.md) | Browser-App ohne externe Laufzeit-Dienste. |

## 3. Offene Nachweise

- Die Zuordnung belegt eine **Architekturbegründung**, noch keine reale Erfüllung. Die tatsächlichen Tests erfolgen erst nach der Implementierung.
- In `docs/03_traceability.md` nach Freigabe der Architektur die **ADR-IDs als neue Spalte/Verweise** ergänzen; bestehende REQ-/NFR-IDs unverändert lassen.
- Keine Verweise auf gelöschte `NFR-04` bis `NFR-07`: Sie sind nach Professorenfeedback **keine aktiven NFRs** mehr.
