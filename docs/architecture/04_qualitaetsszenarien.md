# MatchDay – Qualitätsszenarien (Phase 2, ADD / Utility Tree)

**Stand:** 30.11.2026  
**Status:** Architekturentwurf – Prüfkriterien sind Ziele, keine gemessenen Testergebnisse  
**Quellen:** [`../requirements/07_nichtfunktional.md`](../requirements/07_nichtfunktional.md), [`../requirements/05_anforderungen.md`](../requirements/05_anforderungen.md), Architekturfolien Prof. Petersen (ISO/IEC 25010, ADD und ATAM).

> **Endstand (09.12.2026):** So implementiert und getestet; die Zuordnung zum Code steht in [Komponenten](02_komponenten.md) §2 und der [Traceability-Matrix](../03_traceability.md) §3, die Messwerte zu QS-01 bis QS-03 im [Testbericht](../testing/04_testbericht.md). Der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Zweck und Vorgehen

Aus **NFR-01 bis NFR-03** werden prüfbare Qualitätsszenarien abgeleitet. Danach werden geeignete Architekturtaktiken gewählt. Das entspricht dem Grundgedanken von **Attribute-Driven Design (ADD)**: erst Qualitätsszenarien, dann technische Entscheidungen. **REQ-14** (Datenerhalt) und **REQ-17** (Offline-Nutzung) sind **funktionale Anforderungen** und werden separat als Architektur-Randbedingungen berücksichtigt – nicht in neue NFRs umbenannt.

## 2. Utility Tree (Prioritäten als Entwurfsentscheidung)

```mermaid
flowchart TD
  A[MatchDay – Qualität]
  A --> B[Portabilität]
  A --> C[Reaktionszeit]
  A --> D[Bedienbarkeit]
  B --> B1[QS-01: Chrome/Edge auf Windows]
  C --> C1[QS-02: Aktualisierung ≤ 2 s]
  D --> D1[QS-03: Endstand ≤ 60 s eingeben]
```

**Wichtig:** Die Priorisierung der Qualitätsszenarien ist eine Entwurfsentscheidung für die Architektur, keine neue 100-Dollar-Interviewauswertung.

| Szenario | Quelle | Auslöser / Umgebung | Erwartete Reaktion | Messung und Sollwert | Risiko / Taktik |
|---|---|---|---|---|---|
| **QS-01** | **NFR-01** | Turnierleitung nutzt die lokale Anwendung unter Windows bei **1366 × 768 px, 100 % Zoom** in Chrome bzw. Edge und führt einen kompletten Turnierablauf mit 4 Teams durch. | Alle Pflichtaktionen sind ohne horizontales Scrollen erreichbar und auslösbar. | Vollständiger Durchlauf in **beiden** Browsern (Versionsnummern im Testprotokoll); Sollwert **0** nicht erreichbare Pflichtaktionen. | Standard-HTML und CSS, keine browserexklusiven APIs, manuelle Browsertests. |
| **QS-02** | **NFR-02** | In einer Liga mit **8 Teams / maximal 28 Spielen** wird ein Endstand gespeichert oder korrigiert. | Ergebnis und neu berechnete Ligatabelle werden angezeigt. | **Fünf Ergebnisänderungen**, jeweils Sichtbarkeit **≤ 2 Sekunden** nach dem Klick auf „Speichern“ (5 von 5). Zusätzlich Gesamtspielplan korrekt berechnen. | Kleine Datenmenge; reine Berechnungsfunktionen; lokale Verarbeitung, keine externen Requests. |
| **QS-03** | **NFR-03** | Eine Testperson, die MatchDay nicht mitentwickelt hat, erhält nach einer Einweisung von **höchstens 5 Minuten** ein vorhandenes Spiel und einen genannten Endstand. | Endstand wird eingetragen und gespeichert; die App bestätigt sichtbar. | **Drei Eingaben**, jede **≤ 60 Sekunden** ab Nennung des Endstands (3 von 3). | Beschriftete Eingabefelder direkt beim Spiel, ein Speichern-Knopf je Spiel, verständliche Validierungsmeldung. |

## 3. Funktionale Randfälle – getrennt von den Qualitätsszenarien

| Anforderung | Szenario | Technische Folge |
|---|---|---|
| **REQ-14** | Turnier mit 5 Teams und zwei Endständen wird nach Browser-Neuladen bzw. -Neustart an derselben lokalen Adresse wiederhergestellt. | Repository-Schnittstelle mit lokalem Speicheradapter; Laden/Speichern behandeln. |
| **REQ-15** | Nach Spielplangenerierung werden Teamänderungen zurückgewiesen. | Regel in Anwendungs-/Domänenlogik, nicht nur versteckter Button. |
| **REQ-17** | Nach lokalem Start funktioniert der Ligaablauf ohne Internet. | Keine externen Laufzeit-Abhängigkeiten; lokale Assets und lokale Berechnung. |

## 4. Ergebnis der ADD-Ableitung

1. **QS-02 + REQ-17:** Spielplan und Tabelle laufen lokal in reinen JavaScript-Funktionen; es sind keine externen Aufrufe erforderlich.
2. **QS-01 + QS-03:** Eine schlanke Browseroberfläche mit HTML/CSS/JavaScript senkt technische Hürden und erleichtert die Bedienung.
3. **REQ-14:** Speicherung über eine austauschbare Repository-Schnittstelle, für das MVP mit `localStorage`.
4. **REQ-15:** Geschäftsregeln nicht in die Oberflächenelemente verlagern, sondern zentral prüfen.

**Prüfstatus:** Szenarien definiert; noch nicht ausgeführt. Tatsächliche Messungen und Testnachweise erst in Phase 5 ergänzen.
