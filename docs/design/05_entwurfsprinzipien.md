# MatchDay – Entwurfsprinzipien und Entwurfsmuster

**Projekt:** MatchDay · Software Engineering · Phase 3 (LZ3)  
**Stand:** 01.12.2026 · **Status:** Detailentwurf, noch nicht implementiert oder getestet  
**Ablage:** `docs/design/05_entwurfsprinzipien.md`

> **Endstand (09.12.2026):** Implementiert und getestet; Nachträge zur Umsetzung stehen in den Umsetzungsabschnitten dieses Dokuments, die Zuordnung zu Code und Tests in der [Traceability-Matrix](../03_traceability.md) §3 und §4. Der Status oben gibt den Stand zum angegebenen Datum wieder.

**Grundlagen:** [Klassendiagramm](01_klassendiagramm.md), [Datenmodell](02_datenmodell.md), [Spielplan-Ablauf](03_ablauf-spielplan.md), [Ablauf Ergebniseingabe](04_ablauf-ergebnis-eintragen.md), [Komponenten und Schnittstellen](../architecture/02_komponenten.md), [ADR-01](../architecture/adr/ADR-01-schichtenarchitektur.md), [ADR-02](../architecture/adr/ADR-02-lokale-speicherung.md), [ADR-03](../architecture/adr/ADR-03-javascript-ohne-framework.md).

## 1. Ziel und Entwurfsrahmen

MatchDay ist ein **kleines Liga-MVP für 4–8 Mannschaften**, das auf **einem Rechner** läuft. Es organisiert Spielrunden, erfasst Ergebnisse und berechnet die Ligatabelle. Genau **ein Turnier** wird lokal gespeichert; ein neues ersetzt ein vorhandenes nur nach Bestätigung. Technisch sind **HTML, CSS und JavaScript ohne verpflichtendes Framework**, ein modularer Monolith mit Schichten und `localStorage` hinter einer Repository-Schnittstelle vorgesehen (ADR-01 bis ADR-03).

Der Entwurf soll **einfach, nachvollziehbar und testbar** sein. Entwurfsprinzipien sind Regeln für die Gestaltung des Codes; Entwurfsmuster sind konkrete wiederverwendbare Lösungsansätze. Nicht jedes Prinzip benötigt eine eigene Klasse oder Bibliothek.

## 2. Trennung der Verantwortlichkeiten (Separation of Concerns / Single Responsibility)

**Prinzip:** Jeder Baustein übernimmt eine klar erkennbare Aufgabe und soll möglichst nur aus einem fachlichen Grund verändert werden.

| Baustein | Hauptverantwortung | Gehört ausdrücklich nicht dazu |
|---|---|---|
| UI (HTML/CSS/JS) | Eingaben, Ansichten und Meldungen anzeigen | Ligapunkte selbst berechnen oder `localStorage` direkt verwalten |
| `TurnierService` | Nutzeraktionen und den Turnierzustand koordinieren | HTML erzeugen oder Tabellenformeln duplizieren |
| `DomaenenValidierung` | Namen, Teamzahl, Endstände und erlaubte Änderungen prüfen | Benutzeroberfläche zeichnen |
| `SpielplanGenerator` | Paarungen in Spielrunden erzeugen | Ergebnisse speichern |
| `TabellenRechner` | Aus gewerteten Spielen Tabellenzeilen und Plätze berechnen | Browser-Speicher lesen |
| `LocalStorageAdapter` | Ein Turnier im Browser speichern und laden | Spielregeln festlegen |

**Anwendung:** Beim Eintragen eines Ergebnisses sendet die UI die Eingabe an `TurnierService`. Der Service nutzt Validierung und Repository; nach erfolgreichem Speichern wird über `TabellenRechner` die Tabelle neu berechnet. Der Ablauf ist im [Sequenzdiagramm](04_ablauf-ergebnis-eintragen.md) dokumentiert.

**Nutzen:** Fehler sind leichter zu finden und einzelne Module lassen sich unabhängig prüfen. **Nachteil:** Für ein kleines Projekt entstehen mehrere Dateien und Aufrufe; deshalb keine weiteren Schichten ohne erkennbaren Bedarf ergänzen.

## 3. Hohe Kohäsion und lose Kopplung

**Prinzip:** Zusammengehöriges liegt in einem Modul (**hohe Kohäsion**). Module sollen möglichst wenig über die internen Details anderer Module wissen (**lose Kopplung**).

- `TabellenRechner` benötigt Teams und Spiele als Eingaben, aber keine DOM-Elemente und keine Browser-API.
- `SpielplanGenerator` erhält eine geordnete Teamliste und liefert Spiele mit `runde` zurück; er muss keine Oberfläche kennen.
- Die UI verwendet die öffentlichen Operationen von `TurnierService`, statt direkt den Turnierzustand an mehreren Stellen zu verändern.

**Entwurfsentscheidung:** Fachliche Regeln bleiben unabhängig von der Darstellung. Das erleichtert später die geplanten Unit-Tests (vor allem REQ-05/06 und REQ-10–13). Die Modulgrenzen sind im [Klassendiagramm](01_klassendiagramm.md) sichtbar.

## 4. Repository-Muster und Dependency Inversion (DIP)

**Muster / Prinzip:** `TurnierService` soll von einem **abstrakten Speichervertrag** (`TurnierRepository`) abhängen und nicht direkt von `window.localStorage`. Der technische `LocalStorageAdapter` erfüllt diesen Vertrag.

```mermaid
classDiagram
    class TurnierService
    class TurnierRepository {
        <<interface>>
        +laden() Turnier
        +speichern(turnier)
    }
    class LocalStorageAdapter {
        +laden() Turnier
        +speichern(turnier)
    }
    TurnierService ..> TurnierRepository : benutzt
    TurnierRepository <|.. LocalStorageAdapter : implementiert
```

**Konkrete Anwendung:** Der Service nutzt nur `laden()` und `speichern(turnier)`; wie der Adapter Daten als JSON serialisiert, einen Schlüssel verwendet und Speicherfehler behandelt, bleibt im Adapter. Vorgesehen sind `schemaVersion: 1` und der Schlüssel `matchday.turnier.v1` (siehe [Datenmodell](02_datenmodell.md)).

**Vorteile:** Speichervorgänge können mit einem Test-Dummy simuliert werden; die Fachlogik ist nicht an eine Browser-API gebunden. **Nachteil:** Ein zusätzlicher Vertrag erhöht den Entwurfsaufwand. Es wird trotzdem **kein zweites Speichersystem** implementiert, solange es nicht benötigt wird.

**JavaScript-Hinweis:** `<<interface>>` ist hier ein **logischer Vertrag im UML-Entwurf**. Für das MVP sind weder TypeScript noch eine spezielle Interface-Syntax vorgeschrieben. Dokumentierte JavaScript-Modul-Exporte und Tests reichen als mögliche Umsetzung aus (ADR-03).

## 5. Fassade (Facade): Anwendungssteuerung über `TurnierService`

**Muster:** Die UI greift über **einen klaren Einstiegspunkt** auf typische Turnieraktionen zu. `TurnierService` bündelt die Koordination der Domänenbausteine.

| Öffentliche Aktion (Entwurfsstand) | Koordinierter Ablauf |
|---|---|
| `turnierAnlegen(name, ersatzBestaetigt)` | Namen prüfen; bei vorhandenem Turnier ausdrückliche Ersetzungsbestätigung verlangen; neuen gültigen Zustand speichern |
| `teamHinzufuegen(name)` | Rand-Leerzeichen entfernen; doppelte Namen ohne Beachtung der Groß-/Kleinschreibung abweisen; Teamsperre prüfen |
| `spielplanErzeugen()` | 4–8 Teams validieren; Rundenspielplan generieren; speichern; danach Teamänderungen sperren |
| `ergebnisSetzen(spielId, heimTore, gastTore)` | Endstand prüfen; Arbeitskopie speichern; bei Erfolg Tabelle neu berechnen |
| `zustandLesen()` | Turnierzustand und erforderliche Ansichten/Daten bereitstellen |

**Vorteil:** Die UI muss nicht selbst wissen, wie Validierung, Spielplan, Tabelle und Speicherung zusammenwirken. **Risiko:** Eine Fassade kann zu groß werden; fachliche Berechnungen gehören daher weiterhin in die spezialisierten Module.

**Wichtig:** Der Benutzer bestätigt das Ersetzen im UI; der Service muss aber auch ohne gültige Bestätigung das Überschreiben des einzigen gespeicherten Turniers verweigern. Bei einem Abbruch oder Speicherfehler darf das bisherige Turnier nicht als ersetzt gelten.

## 6. DRY, KISS und YAGNI

| Prinzip | Bedeutung | Konkrete Umsetzung in MatchDay |
|---|---|---|
| **DRY** (*Don't Repeat Yourself*) | Eine Regel möglichst nur an einer fachlichen Stelle | Namensprüfung zentral in `DomaenenValidierung`; Tabellenwerte nur im `TabellenRechner` berechnen, nicht separat in der UI |
| **KISS** (*Keep It Simple*) | Einfachste Lösung, die die Anforderungen erfüllt | Ein Liga-Modus; ein gespeichertes Turnier; `runde` als Zahl statt eigener Kalenderverwaltung |
| **YAGNI** (*You Aren't Gonna Need It*) | Keine Funktionen vorab bauen, die derzeit nicht benötigt werden | Kein K.-o.-Baum, Login, Mehrgeräte-Synchronisierung, Datenbankserver oder aufwendiges Framework |

**Abwägung:** Zu starke Abstraktion wäre für dieses Studienprojekt unnötig. Wir bauen deshalb nur die Modulgrenzen, die durch ADRs, Anforderungen und Testbarkeit begründet sind.

## 7. Prüfbarkeit und robuste Zustandsänderungen

**Prinzip:** Kritische Regeln müssen getrennt von Browserdarstellung und Speicherung überprüfbar sein. Ein fehlgeschlagener Speichervorgang darf nicht fälschlich als Erfolg angezeigt werden.

| Zu prüfende Regel | Verantwortlicher Baustein | Geplanter Test (noch nicht ausgeführt) |
|---|---|---|
| 4 Teams: 3 Runden, 6 eindeutige Spiele | `SpielplanGenerator` | Jedes Team pro Runde höchstens einmal; alle Paarungen genau einmal |
| 5 Teams: 5 Runden, je eine Freirunde | `SpielplanGenerator` | 10 Spiele, vollständige Paarungsliste |
| `  Team Rot  ` und danach `team rot` | `DomaenenValidierung` | Erstes bereinigt, zweites als Duplikat abgewiesen |
| Vollständiger Tabellengleichstand | `TabellenRechner` | Gleiche Plätze `1, 1, 3`; alphabetische Anzeige innerhalb der Ranggruppe |
| Endstand von `2:1` zu `1:1` ändern | `TurnierService` und `TabellenRechner` | Tabelle aus aktuellen Endständen vollständig neu berechnen |
| Neues Turnier ohne Bestätigung | `TurnierService` / Repository | Bisheriges Turnier bleibt erhalten |
| Speicherfehler | `LocalStorageAdapter` / Service | Fehlermeldung; kein fälschlicher Erfolg oder stilles Überschreiben |

**Entwurfsstrategie:** Zuerst gültige Eingaben prüfen, dann den neuen Zustand vorbereiten, dann speichern und erst bei Erfolg den sichtbaren Zustand als gespeichert behandeln. Der Ablauf ist in [Ergebniseingabe](04_ablauf-ergebnis-eintragen.md) und [Spielplanerstellung](03_ablauf-spielplan.md) beschrieben.

## 8. Bezug zu Anforderungen und ADRs

| Entwurfsprinzip / Muster | Anforderungen | Architekturgrundlage |
|---|---|---|
| Trennung der Verantwortlichkeiten, hohe Kohäsion | REQ-05–14; NFR-02 | ADR-01, Komponentenmodell |
| Repository und Dependency Inversion | REQ-14, REQ-17 | ADR-02 |
| Fassade / `TurnierService` | REQ-01–09, REQ-14–15 | ADR-01 |
| DRY und fachliche Validierung | REQ-02–05, REQ-08, REQ-10–13, REQ-15 | ADR-01 |
| KISS / YAGNI | Liga-MVP 4–8 Teams; lokale Nutzung | ADR-01 bis ADR-03, RB-01/02/05 |
| Trennbare Tests | Spielplan, Ergebnisse, Tabelle, Speicherung; NFR-02 | ADR-01 und ADR-02 |

Diese Beziehungen sind **Entwurfszuordnungen**. Nach der Implementierung werden tatsächliche Code- und Testverweise in [`docs/03_traceability.md`](../03_traceability.md) ergänzt. Die ältere Anforderungsdokumentation muss vor `v0.2` noch an die vier am 01.12. bestätigten Detailregeln angeglichen werden.

## 9. Eigener Beitrag, Status und nächste Schritte

Die vier verbindlichen Detailregeln (geteilter Rang, nur ein gespeichertes Turnier, Eindeutigkeit der Mannschaftsnamen, Spielrunden statt Kalendertage) wurden vom Projektverfasser festgelegt. Diese Entwurfsdatei wurde mit Unterstützung von ChatGPT aus den bisherigen Projektartefakten formuliert; der Projektverfasser prüft und übernimmt sie auf GitHub. Die KI-Nutzung ist entsprechend in `docs/05_ki-nutzung.md` zu ergänzen.

**Status:** Dokumentierter Entwurf. Es wurde für diesen Schritt **kein Programmcode erstellt oder getestet**. Die Umsetzung erfolgt später mit Claude, wie für das Projekt vereinbart.

**Als Nächstes:** `06_ui-entwurf.md` gemeinsam gestalten; lokalen Startweg und Coding-Standard festlegen; Anforderungen und Traceability abgleichen; CHANGELOG und Tag `v0.2` erst nach Abschlussprüfung aktualisieren.
