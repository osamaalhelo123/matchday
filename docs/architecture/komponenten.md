# MatchDay – Komponentendiagramm und Schnittstellen

**Stand:** 01.12.2026 · **Status:** Architekturentwurf (noch kein implementierter Code)  
**Quellen:** `REQ-01`–`REQ-17`, `NFR-01`–`NFR-03`, Softwarearchitektur-Folien 50/51 (Komponentendiagramm: Komponente, bereitgestellte und benötigte Schnittstelle, Abhängigkeit).

## 1. UML-Komponentendiagramm

![MatchDay – UML-Komponentendiagramm](komponentendiagramm.png)

**Notation nach Folie 50/51:** Komponente = Rechteck mit Komponentensymbol · bereitgestellte Schnittstelle = Kreis („Lollipop“) · benötigte Schnittstelle = Halbkreis („Socket“) · Abhängigkeit = gestrichelter Pfeil «use» zur genutzten Schnittstelle. Die gestrichelten Rahmen zeigen die vier Schichten aus [ADR-01](adr/ADR-01-schichtenarchitektur.md). Der Browser-Speicher liegt außerhalb von MatchDay und wird vom Browser bereitgestellt ([ADR-02](adr/ADR-02-lokale-speicherung.md)).

**Dateien:** `komponentendiagramm.png` (Bild) und `komponentendiagramm.svg` (bearbeitbare Quelle) liegen zusammen mit `komponenten.md` im Ordner `docs/architecture/`.

Die Komponentenkästen stellen logische Module dar. Das Diagramm benennt benötigte und bereitgestellte Schnittstellen; die konkreten Modulnamen und Dateipfade werden im Detailentwurf bestätigt. Das sind **logische Schnittstellen**, keine HTTP-APIs.

## 2. Komponenten und Verantwortlichkeiten

| Komponente | Aufgabe | REQ |
|---|---|---|
| **UI** | Turnierformular, Mannschaftsliste, Spielplan-, Ergebnis- und Tabellenansicht; Rückmeldungen zu ungültigen Eingaben | REQ-01–04, 07–09, 13, 16 |
| **Anwendungssteuerung** | Nutzeraktionen koordinieren; Zustandsübergang `Vorbereitung → Spielplan vorhanden`; Teamsperre auch in Logik prüfen; Speichern und Laden anstoßen | REQ-01–09, 13–17 |
| **SpielplanGenerator** | Eine einmalige Paarung jedes Team-Paares für 4–8 Teams erzeugen (`n(n−1)/2`) | REQ-05, REQ-06 |
| **TabellenRechner** | Gewertete Ergebnisse aggregieren, 3/1/0 Punkte, Tordifferenz und geteilte Ränge berechnen | REQ-09–13 |
| **TurnierRepository / LocalStorageAdapter** | Daten mit gültiger Struktur speichern, nach dem Neuladen wiederherstellen, Speicherfehler signalisieren | REQ-14, REQ-17 |
| **Domänenvalidierung** | Mannschaftsnamen, Anzahl und Ergebnisse prüfen (kann im Domänenmodul implementiert werden) | REQ-01, 02, 05, 08, 15 |

## 3. Bereitgestellte und benötigte Schnittstellen

| Schnittstelle / Vertrag | Anbieter (bereitgestellt) | Nutzer (benötigt) | Beispieloperationen (Entwurfsstand) |
|---|---|---|---|
| **IAnwendungssteuerung** | Anwendungssteuerung | UI | `turnierAnlegen(name)`, `teamHinzufuegen(name)`, `spielplanErzeugen()`, `ergebnisSetzen(spielId, heim, gast)`, `zustandLesen()` |
| **ISpielplanGenerator** | SpielplanGenerator | Anwendungssteuerung | `generieren(teams) -> spiele[]` |
| **ITabellenBerechnung** | TabellenRechner | Anwendungssteuerung | `berechnen(teams, spiele) -> tabellenzeilen[]` |
| **ITurnierRepository** | LocalStorageAdapter | Anwendungssteuerung | `laden() -> turnier/null`, `speichern(turnier) -> Erfolg/Fehler` |
| **IValidierung** (interner Vertrag) | Domänenvalidierung | Anwendungssteuerung | `pruefeTurnier()`, `pruefeEndstand()`, `pruefeTeamAenderung()` |

**Hinweis:** Die `I...`-Namen sind Architektur-Verträge, **keine Pflicht zur Verwendung von TypeScript oder Klassen**. Sie können in JavaScript durch dokumentierte Modul-Exporte und Tests realisiert werden.

## 4. Datenfluss: Ergebnisänderung

1. UI übergibt das Spiel und beide Torzahlen an die Anwendungssteuerung.
2. Validierung lehnt ungültige Torzahlen ab (**REQ-08**).
3. Anwendungssteuerung ändert den Endstand (**REQ-09**) und versucht den aktuellen Zustand zu speichern (**REQ-14**).
4. Nach erfolgreicher Übernahme berechnet TabellenRechner die aktuelle Tabelle (**REQ-10–13**).
5. UI zeigt aktualisiertes Ergebnis und Rangliste. Bei Speicherfehler erfolgt eine verständliche Meldung; Verhalten wird im Detailentwurf präzisiert.

## 5. Prüfbarkeit vor der Implementierung

- Spielplan und Tabelle werden unabhängig von DOM und Speicher automatisiert getestet.
- `localStorage` wird über den Repository-Vertrag gekapselt; Fehler können im Test simuliert werden.
- Browserdarstellung wird später gegen NFR-01, NFR-03 geprüft.

**Keine impliziten Zusatzfunktionen:** Kein Login, kein Online-Livebild, keine Spielerprofile und kein K.-o.-Turnierbaum im MVP.
