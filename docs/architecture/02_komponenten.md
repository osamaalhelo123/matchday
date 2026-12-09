# MatchDay – Komponentendiagramm und Schnittstellen

**Stand:** 06.12.2026 · **Status:** überarbeitet nach Rückmeldung von Prof. Petersen und mit der Implementierung abgeglichen (Branch `phase-4-implementierung`)  
**Quellen:** `REQ-01`–`REQ-17`, `NFR-01`–`NFR-03`, Softwarearchitektur-Folien 50/51 (Komponentendiagramm: Komponente, bereitgestellte und benötigte Schnittstelle, Abhängigkeit), [ADR-01](adr/ADR-01-schichtenarchitektur.md) bis [ADR-03](adr/ADR-03-javascript-ohne-framework.md).

## 1. UML-Komponentendiagramm

![MatchDay – UML-Komponentendiagramm](komponentendiagramm.png)

**Notation nach Folie 50/51:**
- **Komponente:** Rechteck mit Komponentensymbol.
- **Bereitgestellte Schnittstelle:** Kreis („Lollipop“).
- **Benötigte Schnittstelle bzw. Aufruf:** gestrichelter Pfeil «use» zur genutzten Schnittstelle.
- **Schichten:** Die gestrichelten Rahmen zeigen die vier Schichten aus ADR-01.
- **Browser-Speicher:** `localStorage` liegt als Browser-API außerhalb der Anwendung.

**Dateien:**
- Im Ordner `docs/architecture/` liegen `komponentendiagramm.png` (Bild) und `komponentendiagramm.svg` (bearbeitbare Quelle).
- Die Schnittstellen sind **logische Schnittstellen**, keine HTTP-APIs.

### Änderungen am 06.12.2026 (Rückmeldung Prof. Petersen)

| Kritikpunkt | Korrektur |
|---|---|
| Der TurnierService war im Architekturkonzept vorgesehen, fehlte aber im Diagramm. | Der **TurnierService** ist jetzt eine eigene Komponente in der Anwendungssteuerung. Er stellt `ITurnierService` bereit und ist die einzige Verbindung zwischen Oberfläche, Domäne und Speicher. |
| Die Oberflächen waren als ein einziger UI-Block dargestellt. Nicht erkennbar war, wer was aufruft und welche Daten fließen. | Die UI ist in **Startmodul, TurnierAnsicht, SpielplanAnsicht und TabellenAnsicht** aufgeteilt. Jeder Pfeil nennt die aufgerufenen Operationen, die Legende die übergebenen Daten. |
| Der Spielplangenerator wirkte so, als würde er alle Oberflächen bedienen. | Der **SpielplanGenerator** hat genau einen Nutzer: den TurnierService. Keine Ansicht ruft ihn direkt auf. |
| Weitere Unstimmigkeiten | Die Domäne ist als Komponente mit drei inneren Komponenten dargestellt, die Abhängigkeiten zwischen ihnen sind sichtbar. Die tatsächliche Abhängigkeit des Speicheradapters von den Konstanten des Datenmodells ist eingezeichnet. Alle Dateipfade sind ergänzt. |

## 2. Komponenten und Verantwortlichkeiten

| Schicht | Komponente | Datei(en) | Aufgabe | REQ |
|---|---|---|---|---|
| Präsentation | **Startmodul** | `src/main.js` | Erzeugt LocalStorageAdapter und TurnierService. Liest nach jeder Änderung den Zustand und gibt ihn an alle Ansichten weiter. Keine Fachlogik. | REQ-14, REQ-16 |
| Präsentation | **TurnierAnsicht** | `src/ui/turnier-ansicht.js` | Formulare für Turnier und Mannschaften, Ersetzen-Dialog, „Spielplan erzeugen“, Anzeige der Sperre | REQ-01–05, REQ-15 |
| Präsentation | **SpielplanAnsicht** | `src/ui/spielplan-ansicht.js` | Spiele nach Runden, Spielfrei-Hinweis, Endstand eintragen und korrigieren | REQ-07–09 |
| Präsentation | **TabellenAnsicht** | `src/ui/tabellen-ansicht.js` | Ligatabelle mit Platz, Mannschaft, SP, S, U, N, T, GT, TD, PKT (nur Anzeige) | REQ-10–13 |
| Präsentation (Hilfsmodule) | – | `src/ui/dom.js`, `src/ui/eingabe.js` | Elemente sicher per `textContent` erzeugen; Torfeld lesen (leer wird nie 0) | REQ-08 |
| Anwendungssteuerung | **TurnierService** | `src/app/turnier-service.js` | Koordiniert jede Nutzeraktion: neuen Zustand bilden, mit der Domäne prüfen, speichern, erst nach Erfolg übernehmen. Prüft geladene Daten fachlich. Sperrt Teamänderungen nach dem Spielplan. | REQ-01–09, REQ-13–15 |
| Domäne | **Fachobjekte & Validierung** | `src/domain/fachobjekte.js`, `domaenen-validierung.js`, `konstanten.js`, `validierungs-fehler.js` | Turnier, Mannschaft, Spiel; Regeln für Namen (D-03), Anzahl (REQ-05, D-05), Endstände (REQ-08) und Teamsperre (REQ-15) | REQ-01–05, 08, 09, 15 |
| Domäne | **SpielplanGenerator** | `src/domain/spielplan-generator.js` | Jeder-gegen-jeden in Spielrunden (Kreisverfahren, Freilos, D-04) mit Selbstprüfung | REQ-05–07 |
| Domäne | **TabellenRechner** | `src/domain/tabellen-rechner.js` | Punkte 3/1/0, Statistik, Sortierung, Wettbewerbsrang 1, 1, 3 (D-01) | REQ-10–13 |
| Persistenz | **LocalStorageAdapter** | `src/storage/local-storage-adapter.js`, `turnier-struktur.js`, `turnier-repository.js`, `speicher-fehler.js` | Genau ein Turnier speichern und laden; Struktur prüfen; Speicherfehler melden | REQ-14, REQ-17 |

## 3. Bereitgestellte und benötigte Schnittstellen

| Schnittstelle | Anbieter | Nutzer | Operationen (wie implementiert) |
|---|---|---|---|
| **ITurnierService** | TurnierService | TurnierAnsicht, SpielplanAnsicht, Startmodul | siehe Abschnitt 4 |
| **IValidierung** | Fachobjekte & Validierung | TurnierService (intern auch SpielplanGenerator, TabellenRechner) | `pruefeTeamname`, `pruefeTeamAenderung`, `pruefeTurniername`, `erstelleTurnier`, `erstelleMannschaft`, `setzeEndstand` |
| **ISpielplanGenerator** | SpielplanGenerator | TurnierService | `generieren(mannschaften) → Spiel[]`, `pruefeSpielplan(mannschaften, spiele)` |
| **ITabellenBerechnung** | TabellenRechner | TurnierService | `berechnen(mannschaften, spiele) → TabellenZeile[]` |
| **ITurnierRepository** | LocalStorageAdapter | TurnierService | `laden() → Turnier \| null`, `speichern(turnier)`; Fehler als `SpeicherFehler` |

**Hinweis:** Die `I...`-Namen sind Architektur-Verträge, **keine Pflicht zu TypeScript oder Klassen**. In JavaScript sind sie als dokumentierte Modul-Exporte umgesetzt. `ITurnierRepository` ist zusätzlich in `src/storage/turnier-repository.js` beschrieben und prüfbar.

## 4. Welche Oberfläche ruft was auf – und welche Daten fließen

| Nr. | Aufrufer → Ziel | Operation | Übergebene Daten | Rückgabe |
|---|---|---|---|---|
| ① | TurnierAnsicht → TurnierService | `turnierAnlegen(name, ersatzBestaetigt)` | Turniername; `true` erst nach „Ersetzen“ im Dialog (D-02) | Zustand |
| ① | TurnierAnsicht → TurnierService | `teamHinzufuegen(name)`, `teamUmbenennen(teamId, name)`, `teamEntfernen(teamId)` | Mannschaftsname bzw. Team-ID | Zustand |
| ① | TurnierAnsicht → TurnierService | `spielplanErzeugen()` | – | Zustand mit Spielen |
| ② | SpielplanAnsicht → TurnierService | `ergebnisSetzen(spielId, heimTore, gastTore)` | Spiel-ID und zwei Torzahlen; ein leeres Feld wird als `null` übergeben | Zustand mit neu berechneter Tabelle |
| ③ | Startmodul → TurnierService | `zustandLesen()` | – | `{ turnier, tabelle, ladefehler, regeln }` |
| ④ | Startmodul → alle drei Ansichten | `zeige(zustand)` | Zustand | – |
| ⑤ | TabellenAnsicht | ruft nichts auf | erhält `tabelle` (TabellenZeile[]) und Mannschaftsnamen über ④ | – |
| ⑥ | TurnierService → aufrufende Ansicht | Fehlerfall | `ValidierungsFehler` oder `SpeicherFehler` mit Code und deutscher Meldung | Anzeige in der Ansicht, alter Zustand bleibt |

## 5. Datenfluss: Ergebnis eintragen

1. Die SpielplanAnsicht liest beide Torfelder. Ein leeres Feld wird dabei zu `null` und nie zu 0. Danach ruft sie `ergebnisSetzen(spielId, heimTore, gastTore)` auf.
2. Der TurnierService ruft `setzeEndstand` auf. Die Domänenvalidierung lehnt ungültige Torzahlen ab (**REQ-08**).
3. Der TurnierService speichert über `ITurnierRepository` (**REQ-14**) und übernimmt den neuen Stand erst nach erfolgreichem Speichern.
4. `zustandLesen()` berechnet die Tabelle mit dem TabellenRechner neu (**REQ-09–13**).
5. Das Startmodul zeigt den neuen Zustand in allen Ansichten an.
   - Bei einem Fehler erscheint die Meldung direkt am Spiel.
   - Der alte Stand bleibt dann erhalten, und es wird kein falscher Erfolg angezeigt.

## 6. Prüfbarkeit

- **Domäne und Service:** Spielplan, Tabelle, Validierung und TurnierService werden ohne DOM und ohne echten Speicher automatisiert getestet (`tests/unit/`).
- **Speicher:** `localStorage` ist über `ITurnierRepository` gekapselt; Speicherfehler lassen sich im Test nachstellen.
- **Browser:** Die Darstellung wird im Browser gegen NFR-01 und NFR-03 geprüft (Testprotokoll).

**Keine impliziten Zusatzfunktionen:** Kein Login, kein Online-Livebild, keine Spielerprofile und kein K.-o.-Turnierbaum im MVP.
