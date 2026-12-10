# MatchDay – Sequenzdiagramm: Spielergebnis eintragen (UC-04)

**Stand:** 01.12.2026, Nachtrag 03.12.2026 · **Status:** Phase 3 – Detailentwurf; Domänenteile in Phase 4 umgesetzt (Abschnitt 5)  
**Ablage:** `docs/design/04_ablauf-ergebnis-eintragen.md`  
**Bezug:** UC-04, UC-05, UC-08, UC-09, REQ-08–14, ADR-01, ADR-02

## 1. Ziel

Die Turnierleitung trägt einen **Endstand** für ein vorhandenes Spiel ein oder korrigiert ihn. Nur nichtnegative ganze Torzahlen sind erlaubt. Nach erfolgreicher **lokaler Speicherung** wird die Ligatabelle aus allen aktuell gewerteten Spielen neu berechnet. Dadurch werden bei Korrekturen keine Punkte doppelt gezählt.

## 2. UML-Sequenzdiagramm (Mermaid)

```mermaid
sequenceDiagram
    actor TL as Turnierleitung
    participant UI as Benutzeroberflaeche
    participant S as TurnierService
    participant V as DomaenenValidierung
    participant R as TurnierRepository
    participant T as TabellenRechner

    TL->>UI: Endstand fuer Spiel eingeben
    UI->>S: ergebnisSetzen(spielId, heimTore, gastTore)
    S->>V: pruefeEndstand(heimTore, gastTore)
    alt Ungueltiger Endstand
        V-->>S: Fehler
        S-->>UI: Eingabe abgelehnt
        UI-->>TL: Verstaendliche Fehlermeldung
    else Gueltiger Endstand
        V-->>S: Gueltig
        S->>S: Arbeitskopie mit neuem Endstand erstellen
        S->>R: speichern(Arbeitskopie)
        alt Speichern fehlgeschlagen
            R-->>S: Fehler
            S-->>UI: Vorigen Stand behalten
            UI-->>TL: Speicherfehler anzeigen
        else Speichern erfolgreich
            R-->>S: Erfolg
            S->>T: berechnen(Teams, aktuelle Spiele)
            T-->>S: Aktuelle Tabellenzeilen und Raenge
            S-->>UI: Ergebnis, Rundenansicht und Tabelle
            UI-->>TL: Aktualisierte Daten anzeigen
        end
    end
```

Die Berechnung verwendet die bestätigte Rangregel: **Punkte → Tordifferenz → erzielte Tore**; bei vollständiger Gleichheit **geteilter Platz (z. B. 1, 1, 3)**, Darstellung der Gleichplatzierten alphabetisch. Die Rundennummer eines Spiels bleibt bei einer Ergebniskorrektur erhalten.

## 3. Vor- und Nachbedingungen

**Vorbedingungen:** Ein gültiger Spielplan enthält das ausgewählte Spiel.  
**Erfolg:** Endstand ist gespeichert, Tabelle auf Basis aller aktuellen Endstände neu berechnet.  
**Fehler:** Ungültige Werte oder Speicherfehler erzeugen eine verständliche Meldung; kein fälschlich als gespeichert angezeigter Zustand.

## 4. Geplante Prüfbeispiele

| Eingabe | Erwartung |
|---|---|
| `2:1` | Gewertet; Sieger erhält 3 Punkte |
| `0:0` | Gewertet; beide Teams je 1 Punkt |
| `-1:0`, `1,5:0`, leere Eingabe | Abweisen mit Hinweis |
| Korrektur `2:1` → `1:1` | Frühere Siegpunkte weg; beide Teams je 1 Punkt |
| Gleichstand bei Punkten, TD und Toren | Gleicher Rang und alphabetische Anzeige |

Die konkreten Klassen- und Dateinamen werden mit der Implementierung abgeglichen. **Stand 01.12.2026:** Es wurden noch keine Tests durchgeführt. Umsetzung und Testläufe seit 03.12.2026 siehe Abschnitt 5.

## 5. Umsetzung im Code (Nachtrag 03.12.2026)

| Teilnehmer im Diagramm | Umsetzung | Stand |
|---|---|---|
| `DomaenenValidierung.pruefeEndstand` | `src/domain/domaenen-validierung.js`; `setzeEndstand` in `src/domain/fachobjekte.js` liefert die „Arbeitskopie“ des Spiels, das Original bleibt unverändert | Umgesetzt (#24) |
| `TabellenRechner.berechnen` | `src/domain/tabellen-rechner.js` | Umgesetzt (#26) |
| `TurnierRepository` | `src/storage/` | Geplant (#27) |
| `TurnierService.ergebnisSetzen` | `src/app/` | Geplant (#49) |
| Benutzeroberfläche | `src/ui/` | Geplant (#29, #30) |

Alle fünf Prüfbeispiele aus Abschnitt 4 sind als Unit-Tests der Domäne umgesetzt (`tests/unit/domaenen-validierung.test.js`, `fachobjekte.test.js`, `tabellen-rechner.test.js`). Der vollständige Ablauf über Oberfläche und Speicher folgt mit #49 und #29/#30. Testläufe: [Testprotokoll](../testing/02_testprotokoll.md).
