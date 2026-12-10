# MatchDay – Architekturstil und Alternativen

**Stand:** 30.11.2026 · **Status:** angenommener Architekturentwurf für Phase 2  
**Quellen:** [`04_qualitaetsszenarien.md`](04_qualitaetsszenarien.md), [`../requirements/05_anforderungen.md`](../requirements/05_anforderungen.md), [`../requirements/07_nichtfunktional.md`](../requirements/07_nichtfunktional.md), Softwarearchitektur-Folien (Schichten, Komponentendiagramm, ADR).

> **Endstand (09.12.2026):** So implementiert und getestet; die Zuordnung zum Code steht in [Komponenten](02_komponenten.md) §2 und der [Traceability-Matrix](../03_traceability.md) §3, die Messwerte zu QS-01 bis QS-03 im [Testbericht](../testing/04_testbericht.md). Der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Kontext

MatchDay ist ein **kleines Liga-MVP für eine Turnierleitung auf einem Gerät**, mit **4–8 Mannschaften**, einmaliger Jeder-gegen-jeden-Runde, Endständen und automatisch berechneter Tabelle. Kein Login, keine Mehrgeräte-Synchronisation, kein K.-o.-Modus im MVP. Anforderungen: **REQ-01 bis REQ-17**, **NFR-01 bis NFR-03**, **RB-01, RB-02, RB-03, RB-05**.

## 2. Gewählter Stil – modularer Monolith mit Schichten

**Entscheidung (angenommen, siehe ADR-01):** Ein einziges lokal laufendes Browserprogramm, intern nach Verantwortlichkeiten getrennt. Es besteht aus **Darstellung (UI)**, **Anwendungssteuerung**, **Domänenlogik** und **Speicheradapter**. Die Domänenlogik hängt nicht von HTML oder `localStorage` ab. Mehrere JavaScript-Dateien/Module, **kein Monolith in einer einzigen Datei**.

```mermaid
flowchart TD
  UI[Darstellung / UI – HTML, CSS, JS]
  APP[Anwendungssteuerung – TurnierService]
  DOM[Domänenlogik – Spielplan, Endstände, Ligatabelle]
  REPO[Persistenzschnittstelle – TurnierRepository]
  STORE[Browser localStorage]
  UI -->|Anwendungsbefehle und Daten| APP
  APP -->|Berechnungen und Validierung| DOM
  APP -->|laden / speichern| REPO
  REPO -->|Adapter| STORE
```

**Beispielablauf:** Endstand eingeben → Eingabe prüfen → neuen Turnierstand speichern → Tabelle aus den aktuellen Endständen neu berechnen → Oberfläche aktualisieren. Bei Speicherfehler wird ein Hinweis angezeigt; es darf nicht fälschlich ein erfolgreicher Speichervorgang behauptet werden.

## 3. Vergleich der Alternativen

| Alternative | Vorteile | Nachteile | Bewertung für MatchDay |
|---|---|---|---|
| **Unstrukturierter Ein-Datei-Monolith** | Sehr schneller Einstieg | UI, Regeln und Speicherung stark vermischt; schwer testbar | **Abgelehnt:** passt nicht zum geforderten modularen Code. |
| **Modularer Monolith mit Schichten** | Fachlogik separat testbar; wenig Laufzeitaufwand; einfach zu starten | Zusätzliche Schnittstellen/Dateien, etwas mehr Strukturarbeit | **Gewählt (Vorschlag)** für 4–8 Teams. |
| **MVC** | Saubere Trennung von Modell/Ansicht/Steuerung | Zusätzliche Musterbegriffe; kann bei einer kleinen App zu Überstrukturierung führen | Als **UI-internes Prinzip** möglich, nicht als zusätzlicher Groß-Stack nötig. |
| **Client-Server mit Backend und Datenbank** | Mehrgerätebetrieb und zentrale Datenhaltung | Server, API, Betrieb, Sicherheit, Synchronisation | **Nicht für MVP**, da RB-01/05 lokale Einzelplatzlösung vorsehen. |
| **Microservices / Serverless** | Unabhängige Skalierung | Hoher Betriebs- und Kommunikationsaufwand | **Nicht angemessen** bei einem kleinen Einzelplatzprojekt. |

## 4. Verantwortlichkeiten und Abhängigkeiten

| Ebene | Verantwortung | Verwendet | Soll nichts wissen über |
|---|---|---|---|
| UI | Formulare, Buttons, Nachrichten, Spielplan-/Tabellenansicht | Anwendungssteuerung | Berechnungsdetails und `localStorage`-Schlüssel |
| Anwendungssteuerung (TurnierService) | Befehle koordinieren, Teamsperre durchsetzen, Ergebnisse übernehmen | Domänenlogik; Repository-Vertrag | Konkrete DOM-Elemente |
| Domänenlogik | Spielplangenerator; Tor-/Punkteberechnung; Rangfolge; Validierung | Reine Datenobjekte | Browser-APIs, Persistenz, HTML |
| Persistenz | Turnierzustand serialisieren, speichern und wieder laden | Browser `localStorage` | HTML-Darstellung und Sportregeln |

## 5. Trade-offs, Risiken und Schutzmaßnahmen

- **Vorteile:** kein Online-Backend, klare Testgrenzen, fachliche Funktionen können separat geprüft werden.
- **Nachteil:** auf einem anderen Gerät sind die Daten nicht automatisch sichtbar; Teilnehmende schauen auf dem Bildschirm der Turnierleitung mit.
- **Risiko:** `localStorage` kann gelöscht, gesperrt oder voll sein. Speicherversagen muss abgefangen und sichtbar gemeldet werden; keine Cloud-Sicherung zugesagt.
- **Risiko:** JavaScript-Module werden beim direkten `file://`-Öffnen nicht in allen Browsern zuverlässig geladen. Für die spätere Implementierung deshalb einen **einfachen lokalen HTTP-Startweg** vorsehen (kein externer Server nötig).

## 6. Architekturnachweis

**ADRs:** [ADR-01](adr/ADR-01-schichtenarchitektur.md), [ADR-02](adr/ADR-02-lokale-speicherung.md), [ADR-03](adr/ADR-03-javascript-ohne-framework.md).  
**Komponenten:** [`02_komponenten.md`](02_komponenten.md) · **Verteilung:** [`03_verteilung.md`](03_verteilung.md) · **ADR ↔ NFR:** [`05_adr-nfr-mapping.md`](05_adr-nfr-mapping.md).

**Status:** Angenommen (ADR-01). Seit Phase 4 umgesetzt; Komponenten und Dateien siehe [02_komponenten.md](02_komponenten.md) (Stand 06.12.2026).
