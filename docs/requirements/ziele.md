# Ziele und Zielbaum – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Stand:** 18.11.2026 · **Status:** Entwurf für Phase 1 / Meilenstein v0.1  
**Bezug:** [Produktvision](vision.md), [Stakeholder und Kontextfacetten](stakeholder.md), [Interviews INT-01 bis INT-03](erhebung/interview-gesamtauswertung-fuer-claude.md)

## 1. Hauptziel

**Z0 – Hobby-Fußballturniere einfach und nachvollziehbar organisieren.** MatchDay soll die Turnierleitung bei der Vorbereitung, Durchführung und Auswertung kleiner Hobby-Fußballturniere unterstützen. Spielpläne und Tabellen sollen weniger manuelle Arbeit verursachen; Ergebnisse und Platzierungen sollen übersichtlich erkennbar sein.

Die Ziele sind zunächst **Projektziele**, keine endgültig freigegebenen Anforderungen. Konkrete Regeln, Grenzwerte und Akzeptanzkriterien werden in `anforderungen.md` und `nichtfunktional.md` festgelegt.

## 2. Teilziele und Begründung

| ID | Teilziel | Begründung / Quelle |
|---|---|---|
| **Z1** | **Turnier vorbereiten** | Turnierleitung benötigt einen klaren Ausgangspunkt für die Organisation (Projektkonzept; INT-02 B1). |
| Z1.1 | Turnier mit Namen anlegen | Ausgangspunkt aller weiteren Vorgänge (Projektkonzept). |
| Z1.2 | Mannschaften erfassen und verwalten | Teamaufteilung und Teamanzahl unterscheiden sich je Turnier (INT-01/02 D1, D7). |
| **Z2** | **Spielbetrieb organisieren** | Manuelle Spielpläne kosten Zeit und können unübersichtlich sein (INT-02 C3; F1). |
| Z2.1 | Spielplan automatisch erstellen | Hohe Priorität in der 100-Dollar-Methode: Ø 18,3 $ (INT-01–03 F2). |
| Z2.2 | Spielergebnisse erfassen und bei Fehlern korrigieren | Unklare Endstände und Korrekturbedarf (INT-01/02 C2, D6). |
| **Z3** | **Ergebnisse transparent auswerten** | Manuelle Berechnung und unklare Tabellenstände waren Interviewprobleme (INT-01 B4/C3; INT-02 C2). |
| Z3.1 | Punkte, Tore und Tordifferenz korrekt aus Ergebnissen ableiten | Einheitliches 3/1/0-Punktesystem (alle Interviews D4); Tordifferenz als mögliches Sortierkriterium (D5). |
| Z3.2 | Tabelle mit Platzierungen und Ergebnissen übersichtlich anzeigen | Höchste Funktionspriorität: Tabellenberechnung Ø 21,0 $ (INT-01–03 F2). |
| **Z4** | **Kleine, lokal nutzbare Lösung bereitstellen** | Bewusste Projektbegrenzung aus Produktvision und Projektkonzept. |
| Z4.1 | Turnierdaten auf demselben Gerät nach Neuladen erhalten | Kernnutzen aus Projektkonzept / Produktvision. |
| Z4.2 | Bedienung und Lesbarkeit auf dem vorgesehenen Gerät ermöglichen | Interviewwunsch nach einfacher Geräte-Nutzung (INT-01–03 E1/E2); unterstützte Bildschirmgrößen noch festzulegen. |

## 3. Zielbaum (UND / ODER / EXCLUDE)

**UND:** Z0 benötigt Z1, Z2, Z3 und Z4 gemeinsam. Die jeweiligen Unterziele ergänzen sich ebenfalls.  
**ODER:** Für die automatische Spielplanerstellung gibt es mehrere mögliche Varianten. **Für die erste Version ist nur die einfache Liga (jede Paarung einmal) vorgesehen**; Hin- und Rückrunde sind eine mögliche spätere Erweiterung, noch keine zugesagte Funktion.  
**EXCLUDE:** Die bisher gewählte lokale Einzelplatzlösung schließt **für die erste Version** eine öffentliche Live-Plattform mit eigenen Benutzerkonten aus. Dies ist eine Projektabgrenzung, kein technischer Widerspruch für alle zukünftigen Versionen.

```mermaid
flowchart TD
    Z0["Z0 · Hobbyturniere einfach und nachvollziehbar organisieren"]
    Z1["Z1 · Turnier vorbereiten"]
    Z2["Z2 · Spielbetrieb organisieren"]
    Z3["Z3 · Ergebnisse transparent auswerten"]
    Z4["Z4 · Lokal nutzbare Lösung"]
    Z0 -->|UND| Z1
    Z0 -->|UND| Z2
    Z0 -->|UND| Z3
    Z0 -->|UND| Z4
    Z1 --> Z11["Z1.1 · Turnier anlegen"]
    Z1 --> Z12["Z1.2 · Mannschaften verwalten"]
    Z2 --> Z21["Z2.1 · Spielplan erzeugen"]
    Z2 --> Z22["Z2.2 · Ergebnisse erfassen/korrigieren"]
    Z3 --> Z31["Z3.1 · Punkte und Tore berechnen"]
    Z3 --> Z32["Z3.2 · Tabelle anzeigen"]
    Z4 --> Z41["Z4.1 · Daten lokal erhalten"]
    Z4 --> Z42["Z4.2 · Einfache Bedienung"]
    Z21 -->|ODER| A["Einfache Liga: MVP"]
    Z21 -->|ODER| B["Hin-/Rückrunde: offen"]
    Z4 -.->|EXCLUDE im MVP| X["Öffentliches Live-Portal mit Konten"]
    classDef root fill:#102A3D,color:#fff,stroke:#102A3D;
    classDef main fill:#DCECEB,color:#143F41,stroke:#59A39E;
    classDef future fill:#F6F1E6,color:#735E31,stroke:#C9AB73;
    class Z0 root;
    class Z1,Z2,Z3,Z4 main;
    class B,X future;
```

## 4. Offene Zielkonflikte und Entscheidungen

| Thema | Beobachtung | Entscheidung für die spätere Anforderungsanalyse |
|---|---|---|
| **Teamzahl** | Interviewte nennen unterschiedliche Obergrenzen (10, 20, 32). | Machbare maximale Mannschaftszahl für den MVP festlegen (OFF-01). |
| **Turniermodi** | Liga, Hin-/Rückrunde, K.-o. und Gruppenphase werden genannt. | Einfache Liga im MVP; weitere Modi nur nach separater Aufwand-/Prioritätsentscheidung (OFF-02). |
| **Punktgleichheit** | Tordifferenz, Entscheidungsspiel, Karten als Vorschläge. | Eindeutige Sortierreihenfolge festlegen und später testen (OFF-03). |
| **Mannschaftsänderungen** | Teams können bei echten Hobbyturnieren spontan hinzukommen oder wegfallen. | Regel für Änderungen nach Spielplanerstellung bestimmen (OFF-04). |
| **Geräte und Online-Nutzung** | Wunsch nach Handy, PC und Tablet; teils unzuverlässiges Netz. | Unterstützte Geräte und Offline-/Lokal-Nutzung prüfbar definieren (OFF-05). |
| **Detailtiefe** | Spielerstatistiken bei Hobbyturnieren wenig wichtig (Ø 8,3 $). | Umfangreiche Spielerstatistiken nicht als MVP-Kernziel behandeln (OFF-06). |

## 5. Abgrenzung und nächste Schritte

**Im Fokus der ersten Version:** Turnier anlegen, Teams verwalten, eine einfache Liga-Paarung erzeugen, Ergebnisse erfassen/korrigieren, Punkte/Tore/Tabelle automatisch berechnen und Daten auf demselben Gerät erhalten.

**Nicht als Kernumfang zugesagt:** öffentliche Live-Plattform, Benutzerkonten, vollständiges K.-o.-System, umfangreiche Spieler- oder Kartenstatistiken. Eine mobile App aus dem App-Store wird ebenfalls nicht vorausgesetzt.

**Weiterarbeit:** Die Teilziele dienen als Grundlage für Epics, User Stories, konkrete `REQ-xx`/`NFR-xx` und Akzeptanzkriterien. Dabei wird zwischen Interviewwunsch, bewusster Entwurfsentscheidung und verbindlicher Anforderung unterschieden.

*Quellen: MatchDay-Projektkonzept; Produktvision vom 18.11.2026; Stakeholder-Dokument; anonymisierte Interviews INT-01 bis INT-03 (insb. B/C/D/E/F). Die Zielstruktur und die Abgrenzungsentscheidungen wurden KI-unterstützt aus diesen Quellen vorgeschlagen und bedürfen der Prüfung durch den Projektverfasser.*
