# ADR-03 – HTML, CSS und JavaScript ohne verpflichtendes Framework

**Status:** Angenommen · **Datum:** 30.11.2026 · **Verfasser:** MatchDay-Projekt (Architekturentwurf mit KI-Unterstützung)

## Kontext

Die Wahl der Programmiersprache ist nach dem Professorengespräch frei. MatchDay braucht eine einfache lokale Browseroberfläche, nicht einen skalierbaren Online-Service. **NFR-01** betrifft Chrome und Edge, **NFR-03** die Ergebniseingabe in höchstens 60 Sekunden, **REQ-17** Offline-Nutzung.

## Alternativen

- Reines HTML, CSS und JavaScript mit **ES-Modulen** (kein UI-Framework).
- Framework wie React/Next.js.
- Python/Tkinter oder C# als Desktopanwendung.

## Entscheidung und Begründung

**Angenommen:** Statische Weboberfläche mit **HTML + CSS + JavaScript-ES-Modulen**. Komponenten werden als übersichtliche Module organisiert; fachliche Funktionen werden durch Unit-Tests geprüft. Keine externen CDN-Abhängigkeiten zur Laufzeit. Für die Entwicklung und Vorführung ist ein **lokaler HTTP-Startweg** vorzusehen, weil `file://` mit ES-Modulen browserabhängig problematisch sein kann.

## Positive Konsequenzen

- Geringer Einstieg und keine zwingende Framework-Lernkurve.
- Standard-Webtechnologien unterstützen Chrome und Edge; lokaler Betrieb ohne externen Backend-Dienst.
- Minimale Tool-Abhängigkeiten im fertigen Browserprogramm.

## Negative Konsequenzen / Risiken

- DOM-Aktualisierung, Komponentengrenzen und Zustandsverwaltung müssen selbst sauber strukturiert werden.
- Ohne Framework entstehen bei späteren großen Erweiterungen möglicherweise mehr Wartungsarbeiten.
- ES-Module verlangen in der Praxis einen passenden lokalen Startweg; direkte Doppelklick-Ausführung von `index.html` ist **nicht** garantiert.

## Geplanter Nachweis

- **NFR-01:** 4-Team-Turnier in Chrome und Edge bei definierter Auflösung.
- **NFR-03:** drei Endstandeingaben innerhalb von 60 s.
- **REQ-17:** lokal gestartete Anwendung ohne externe Verbindung bedienbar.

**Präzisierung vor Implementierung:** Der konkrete lokale Startbefehl, Toolchain und Testlauf werden in Phase 4 dokumentiert und geprüft; die Technologie ist hier eine Architekturentscheidung, noch kein ausführbarer Code.
