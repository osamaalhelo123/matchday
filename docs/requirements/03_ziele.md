# Ziele und Zielbaum – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Stand:** 27.11.2026 · **Status:** überarbeiteter Entwurf nach dem Feedback von Prof. Petersen vom 20.11.2026  
**Bezüge:** [Produktvision](01_vision.md) · [Funktionale Anforderungen](05_anforderungen.md) · [Nichtfunktionale Anforderungen](07_nichtfunktional.md) · [Interviews](erhebung/interview-gesamtauswertung-fuer-claude.md)

> **Endstand (09.12.2026):** Umgesetzt und getestet. Die Nachweise stehen in der [Traceability-Matrix](../03_traceability.md) und den [Akzeptanztests](../testing/03_akzeptanztests.md); der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Warum wird der Zielbaum korrigiert?

Prof. Petersen hat im Gespräch vom 20.11.2026 (etwa 02:30–04:30) erklärt: **Ein Ziel beschreibt einen gewünschten Zustand oder Nutzen, nicht bloß eine Tätigkeit oder eine App-Funktion.** Bisherige Formulierungen wie „Turnier anlegen“ und „Spielplan erzeugen“ waren deshalb an einigen Stellen eher Funktionen als Ziele.

Die **Funktionen** stehen weiterhin in `05_anforderungen.md` und werden über `REQ`-IDs mit den folgenden **Zielen** verknüpft. Es werden keine neuen Funktionen zugesagt.

## 2. Hauptziel

**Z0 – Kleine Hobby-Fußballturniere mit weniger Organisationsaufwand und nachvollziehbaren Ergebnissen durchführen.**

Gewünschter Zustand: Eine Turnierleitung benötigt für die Planung weniger manuelle Arbeit; während des Turniers sind Begegnungen, Ergebnisse und Tabellenstände vollständig, widerspruchsfrei und verständlich. Ob dieses Ziel erreicht wird, lässt sich später mithilfe der zugeordneten Anforderungen und Tests überprüfen. Eine konkrete Zeitersparnis wurde noch nicht gemessen.

## 3. Teilziele und überprüfbare Hinweise

| Ziel-ID | Gewünschter Zustand / Nutzen | Woran wir ihn später prüfen | Verknüpfte Anforderungen |
|---|---|---|---|
| **Z1** | **Geringerer Aufwand bei der Turniervorbereitung** | Eine gültige Teamliste und ein vollständiger Spielplan liegen ohne manuelle Suche nach Paarungen vor. | REQ-01 bis REQ-07 |
| Z1.1 | Vollständige und eindeutige Mannschaftsdaten | Für ein Turnier sind 4–8 eindeutig benannte Teams hinterlegt. | REQ-02, REQ-05 |
| Z1.2 | Keine nachträglich widersprüchlichen Teamzuordnungen | Nach Spielplanerstellung werden Teamänderungen verhindert. | REQ-15 |
| **Z2** | **Weniger Fehler und Widersprüche während des Spielbetriebs** | Begegnungen und Endstände sind gültig; Korrekturen wirken sich konsistent aus. | REQ-06 bis REQ-09 |
| Z2.1 | Vollständige, eindeutige Begegnungen | Jede Paarung kommt bei einer einfachen Liga genau einmal vor. | REQ-06, REQ-07 |
| Z2.2 | Korrekte Ergebnisse auch nach Änderungen | Eine Ergebniskorrektur führt zu richtig neu berechneten Statistikwerten. | REQ-08 bis REQ-13 |
| **Z3** | **Transparente und verlässliche Ligatabelle** | Platzierung und Punkte sind aus Endständen und bekannten Regeln ableitbar. | REQ-10 bis REQ-13 |
| Z3.1 | Einheitliche Punkte- und Torbewertung | 3/1/0-Punkte-Regel und Tordifferenz werden immer gleich angewandt. | REQ-10, REQ-11 |
| Z3.2 | Nachvollziehbare Rangfolge ohne willkürlichen Sieger | Reihenfolge nach Punkten, Tordifferenz, Toren; bei völliger Gleichheit gleicher Platz. | REQ-12, REQ-13 |
| **Z4** | **Verlässliche Nutzung des Turniers auf einem Gerät** | Daten bleiben nach Neuladen erhalten; Kernfunktionen sind nach lokalem Start offline nutzbar. | REQ-14, REQ-16, REQ-17; NFR-01 bis NFR-03 |
| Z4.1 | Erhalt eines konsistenten Turnierstands | Turnier, Paarungen und Endstände bleiben im selben Browser erhalten, solange der lokale Speicher nicht gelöscht wird. | REQ-14 |
| Z4.2 | Bedienung ohne unnötige Hürden | Nach einer Einweisung von höchstens 5 Minuten ist ein Endstand in höchstens 60 Sekunden eintragbar (Testziel, NFR-03). | NFR-03 |

## 4. Zielbaum

**UND-Verknüpfung:** Die vier Ziele Z1–Z4 tragen gemeinsam zum Hauptziel Z0 bei. Die darunterliegenden Ziele präzisieren den jeweils gewünschten Zustand. Wir fügen keine künstlichen **ODER**- oder **EXCLUDE**-Zweige ein; diese sind nur sinnvoll, wenn es echte Zielalternativen oder Zielkonflikte gibt.

```mermaid
flowchart TD
    Z0["Z0 · Weniger Aufwand, nachvollziehbare Ergebnisse"]
    Z1["Z1 · Vorbereitung vereinfachen"]
    Z2["Z2 · Fehler im Spielbetrieb vermeiden"]
    Z3["Z3 · Tabellenstand transparent halten"]
    Z4["Z4 · Lokal verlässlich nutzbar bleiben"]
    Z0 -->|UND| Z1
    Z0 -->|UND| Z2
    Z0 -->|UND| Z3
    Z0 -->|UND| Z4
    Z1 --> Z11["Z1.1 · Eindeutige Mannschaftsdaten"]
    Z1 --> Z12["Z1.2 · Keine widersprüchlichen Teamzuordnungen"]
    Z2 --> Z21["Z2.1 · Vollständige Paarungen"]
    Z2 --> Z22["Z2.2 · Konsistente Korrekturen"]
    Z3 --> Z31["Z3.1 · Einheitliche Spielbewertung"]
    Z3 --> Z32["Z3.2 · Nachvollziehbare Rangfolge"]
    Z4 --> Z41["Z4.1 · Turnierstand bleibt erhalten"]
    Z4 --> Z42["Z4.2 · Einfache Bedienung"]
```

## 5. Bereits festgelegter Umfang (keine neuen Ziele)

- **4–8 Mannschaften**, einmaliges Jeder-gegen-jeden-System.
- **Sortierung:** Punkte → Tordifferenz → erzielte Tore; bei vollständigem Gleichstand gleicher Platz.
- **Mannschaftsliste nach Spielplanerstellung gesperrt.**
- **Lokale Web-App** ohne Benutzerkonten und ohne geräteübergreifende Synchronisierung.
- **K.-o.-Modus ist nicht Bestandteil des Liga-MVP**; nur eventuell spätere Erweiterung.

Diese Aussagen sind Umfangs- und Lösungsentscheidungen. Ihre konkrete Umsetzung wird in den funktionalen Anforderungen beschrieben.

## 6. Quellen und Status

**Grundlage:** Bisherige Produktvision und Zielbaum, MatchDay-Projektkonzept, anonymisierte Interviews INT-01 bis INT-03, bestätigte Projektentscheidungen vom 18.11.2026 sowie das Professorengespräch vom 20.11.2026. Die Umformulierung der Ziele ist eine fachliche Ableitung, **kein wörtliches Zitat** des Professors.

**Nächste Prüfung vor `v0.1`:** IDs und Links zu `05_anforderungen.md`, `09_priorisierung.md` und später `docs/03_traceability.md` abgleichen. Die genannten Testkriterien sind geplant, noch nicht praktisch nachgewiesen.
