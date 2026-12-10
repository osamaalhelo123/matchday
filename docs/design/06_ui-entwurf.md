# MatchDay – UI-Entwurf (Desktop und Mobilansicht)

**Projekt:** MatchDay · Software Engineering · Phase 3 – Detailentwurf (LZ3)  
**Stand:** 01.12.2026  
**Status:** Gestaltungsrichtung A (dunkles Sport-Design mit grünen Akzenten) vom Projektverfasser ausgewählt; noch keine implementierte oder getestete Oberfläche  
**Ablage:** `docs/design/06_ui-entwurf.md`  
**Grundlage:** `docs/requirements/05_anforderungen.md`, `docs/design/01_klassendiagramm.md`, `docs/design/02_datenmodell.md`, `docs/architecture/01_architekturstil.md`, ADR-01 bis ADR-03

> **Endstand (09.12.2026):** Implementiert und getestet; Nachträge zur Umsetzung stehen in den Umsetzungsabschnitten dieses Dokuments, die Zuordnung zu Code und Tests in der [Traceability-Matrix](../03_traceability.md) §3 und §4. Der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Gestaltungsentscheidung und Bildreferenz

Die Benutzeroberfläche orientiert sich am gemeinsam ausgewählten **Design A**: nahezu schwarzer Hintergrund, dunkle Karten, helle Texte und leuchtend grüne Akzente. Das Ziel ist eine übersichtliche, sportliche und moderne Oberfläche für kleine Hobby-Fußballturniere.

![MatchDay – Designreferenz für Desktop und Smartphone](ui-referenz.png)

**Wichtig:** Das Bild ist ein **visuelles Konzept**, keine bereits funktionsfähige Anwendung und kein pixelgenauer Implementierungsvertrag. Claude soll das Erscheinungsbild **möglichst ähnlich** umsetzen. Einzelne Bildelemente sind nur illustrative Platzhalter: Mannschaftsnamen, Beispielergebnisse, Anstoßzeiten, Trikotsymbole und Stadionmotiv sind **keine zusätzlichen Pflichtfunktionen**. Maßgeblich bleiben die funktionalen Anforderungen und die folgenden Regeln.

### Verbindliche Prinzipien

- **Eine lokale Liga-Anwendung**, auf dem Gerät der Turnierleitung, ohne Login oder Onlinesynchronisierung.
- **Nur ein gespeichertes Turnier**; beim Anlegen eines neuen Turniers wird ein bestehendes erst nach bestätigter Rückfrage ersetzt.
- **4–8 Mannschaften** für die Spielplanerstellung, einfache Jeder-gegen-jeden-Liga.
- **Spielrunden statt Kalendertage**: Alle Runden können an einem einzigen Turniertag stattfinden. Keine automatische Vergabe von Uhrzeiten oder Daten.
- **Ergebnisse und Tabelle** sind automatisch verknüpft; die Tabelle wird aus gültigen Endständen berechnet.
- **K.-o.-System, Spielerprofile, Live-Synchronisation, externer Dienst** sind nicht Teil des MVP.

## 2. Aufbau der Website

### 2.1 Navigation

Desktop: Kopfzeile mit MatchDay-Logo/Schriftzug links, Navigation **Übersicht**, **Turnier**, **Spielplan**, **Ergebnisse**, **Ligatabelle** und klar hervorgehobener Aktion **Turnier erstellen**. Die Bereiche können als einzelne Ansichten oder Sprungmarken innerhalb einer lokalen Web-App umgesetzt werden; sie benötigen **keine fünf separaten HTML-Seiten**.

Mobil: kompakter Kopfbereich und Navigation als Menü oder untere Navigationsleiste; Inhalte untereinander angeordnet.

### 2.2 Übersicht (Dashboard)

- Oben ein kurzer Seitentitel und, falls vorhanden, der Name des aktuellen Turniers.
- Darunter **Karten** für Turnier/Mannschaften, Spielplan, Ergebniserfassung und Ligatabelle, ähnlich der Bildreferenz.
- Bei noch nicht vorhandenem Turnier stattdessen eine klare Leerseite mit **„Turnier erstellen“** und kurzem Hinweis zum Ablauf.
- Ein optionales dekoratives Fußball-/Stadionbanner darf die Bedienung nicht verdrängen und **muss offline verfügbar sein**, falls es verwendet wird. Ohne Bild ist die UI ebenfalls vollständig.

### 2.3 Turnier vorbereiten

- Eingabefeld **„Turniername“**; Button **„Turnier erstellen“** bzw. **„Speichern“**.
- Mannschaftsliste mit Eingabefeld **„Mannschaft hinzufügen“**; pro Mannschaft vor Spielplanerstellung Aktionen **„Umbenennen“** und **„Entfernen“**.
- Leerzeichen am Anfang und Ende eines Mannschaftsnamens entfernen; Namen dürfen nicht leer oder bei ignorierter Groß-/Kleinschreibung doppelt sein.
- Anzeige **„X Mannschaften“** und Hinweis **„Für den Spielplan sind 4 bis 8 Mannschaften erforderlich“**.
- Primärbutton **„Spielplan erzeugen“** erst aktiv, wenn die Anzahl gültig ist. Vorher nachvollziehbare Erklärung; keine versteckte Fehlermeldung.
- Nach Spielplanerstellung ist die Mannschaftsliste sichtbar, aber Änderungen sind gesperrt mit Hinweis **„Mannschaften können nach der Spielplanerstellung nicht mehr geändert werden“**.
- Beim Start eines neuen Turniers mit gespeichertem Turnier: Dialog **„Vorhandenes Turnier ersetzen?“** mit **„Abbrechen“** und **„Ersetzen“**. Bei Abbrechen bleibt das bisherige Turnier unverändert.

### 2.4 Spielplan

- Anzeige aller Begegnungen, gruppiert nach **Runde 1, Runde 2, …**.
- Runde per Reiter oder Auswahlliste auswählbar. Jede Zeile zeigt die beiden Mannschaften und einen Ergebnisstatus: **„Noch kein Ergebnis“** oder **„2 : 1“**.
- Bei einer ungeraden Mannschaftszahl optionaler Hinweis **„Spielfrei: Teamname“** je Runde.
- In jeder Runde spielt jede Mannschaft höchstens einmal. Keine automatisch geplanten Spielzeiten, Daten, Hallen oder Spielfelder.
- Beispiel bei vier Mannschaften: drei Runden und sechs Spiele; bei fünf Mannschaften: fünf Runden und zehn Spiele.

### 2.5 Ergebnisse erfassen und korrigieren

- Pro Begegnung zwei klar beschriftete Eingabefelder für **Heimtore** und **Gasttore**.
- Button **„Ergebnis speichern“**; bei bestehendem Endstand führt dieselbe Aktion eine **Korrektur** durch.
- Nur zwei **nichtnegative ganze Zahlen** werden akzeptiert. Leere, negative oder dezimale Werte werden mit einem verständlichen Hinweis zurückgewiesen.
- Nach erfolgreichem Speichern wird die **Ligatabelle neu berechnet und sofort aktualisiert**.
- Bei fehlgeschlagener lokaler Speicherung erscheint eine Fehlermeldung; die Oberfläche darf nicht fälschlich „Erfolgreich gespeichert“ melden.

### 2.6 Ligatabelle

Desktop-Spalten gemäß REQ-13: **Platz | Mannschaft | SP | S | U | N | T | GT | TD | PKT**. Optional darf eine zusätzliche kompakte Darstellung **„Tore (T:GT)“** verwendet werden, solange die geforderten Werte weiterhin erkennbar bleiben.

Sortierung: zuerst **Punkte**, dann **Tordifferenz**, dann **erzielte Tore** (jeweils absteigend). Bei vollständigem Gleichstand erhalten Teams denselben Tabellenplatz; der folgende Rang überspringt entsprechend viele Plätze (**1, 1, 3**). Innerhalb eines vollständigen Gleichstands alphabetisch anzeigen, ohne den gemeinsamen Rang aufzulösen.

- Punkte und die ersten Plätze dürfen grün hervorgehoben werden; Farbe allein vermittelt keine Information.
- **Noch nicht gewertete Spiele zählen nicht** als gespielte Spiele und erzeugen keine Punkte.
- Mobil darf die Tabelle horizontal scrollbar sein oder in eine kompakte Ansicht wechseln; die geforderten Zahlen müssen weiterhin zugänglich bleiben.

## 3. Farben und Gestaltung (Design-Tokens, Vorschlag)

| Element | Vorgabe | Richtwert |
|---|---|---|
| Seitenhintergrund | Fast schwarz | `#0B1012` |
| Kopfzeile | Sehr dunkles Anthrazit | `#0F1718` |
| Karten | Anthrazit mit dezentem Rand | `#182123` |
| Tabellenzeilen / Eingaben | Dunkles Grau | `#202B2D` |
| Primärfarbe | Sportliches, leuchtendes Grün | `#3BF15B` |
| Primärbutton-Text | Schwarz für guten Kontrast | `#07110A` |
| Haupttext | Fast weiß | `#F5F7F6` |
| Sekundärtext | Hellgrau | `#B8C5C1` |
| Warnungen/Fehler | Deutlich unterscheidbare Fehlfarbe mit Text | `#F87171` |

**Gestaltungsmerkmale:** abgerundete Karten (ca. 12–16 px Radius), dezente Schatten, großzügige Abstände, klar erkennbare Eingabefelder, gut lesbare Tabellen und grüne Primäraktionen. Icon-Symbole sind willkommen, müssen aber eine Textbeschriftung oder zugängliche Bezeichnung haben. Keine zwingenden externen Schriftarten, Icon-CDNs oder Onlinebilder.

## 4. Responsives Layout

| Ansicht | Layoutentscheidung |
|---|---|
| Breiter Desktop | Mehrspaltiges Dashboard: Teamverwaltung links, Spielplan und Ergebnisse daneben, Ligatabelle über die verfügbare Breite |
| Tablet / schmaler Desktop | Karten in zwei oder einer Spalte je nach Platz, Navigation ggf. umgebrochen |
| Smartphone | Karten untereinander, große gut bedienbare Buttons, vereinfachte Navigation, scrollbare Tabelle |

**Hinweis zum Projektumfang:** Die Mobilansicht ist ein **responsiver Gestaltungsentwurf**, aber keine Zusage, dass Daten zwischen Laptop und Smartphone synchronisiert werden. Der technische Standardbetrieb ist die lokale Anwendung am Gerät der Turnierleitung. Der tatsächliche Aufruf auf einem Smartphone wäre gesondert einzurichten und zu testen; er ist für den MVP nicht als eigener Netzbetrieb zugesagt.

## 5. Ansichten und Zustände

| Zustand | Anzeige | Erwartete Aktion |
|---|---|---|
| Noch kein Turnier | Leerer Dashboard-Zustand | Turnier erstellen |
| Turnier mit weniger als 4 Teams | Mannschaftsliste und verständlicher Hinweis | Teams ergänzen |
| Turnier mit 4–8 Teams, ohne Spielplan | Aktivierter Button „Spielplan erzeugen“ | Spielplan erstellen |
| Spielplan vorhanden | Runden/Spiele sichtbar, Teamänderungen gesperrt | Ergebnisse eintragen |
| Spiel ohne Ergebnis | „Noch kein Ergebnis“ | Gültige Tore eingeben |
| Ergebnis gespeichert | Endstand sichtbar und Tabelle aktualisiert | Bei Bedarf korrigieren |
| Ungültige Eingabe | Fehlerhinweis direkt am Eingabebereich | Eingabe korrigieren |
| Speicherfehler | Verständlicher Fehlerstatus, keine falsche Erfolgsmeldung | Ursache prüfen / erneut versuchen |
| Neues Turnier bei vorhandenem Turnier | Bestätigungsdialog | Abbrechen oder bewusst ersetzen |

## 6. Bedienbarkeit und Barrierearmut

- Buttons und Felder besitzen eindeutige sichtbare Bezeichnungen; Fokusmarkierung für Tastaturbedienung.
- Grün dient als Akzent, **nicht als einzige Kennzeichnung** von Zuständen oder Fehlermeldungen.
- Farben müssen ausreichend Kontrast bieten; die endgültigen Kombinationen werden bei Implementierung geprüft.
- Rückmeldungen zu Aktionen sind verständlich, kurz und möglichst direkt am betroffenen Bereich platziert.
- Das Dashboard bleibt bei üblicher Desktop-Auflösung (z. B. 1366 × 768) bedienbar; mobile Darstellung ist ergänzend vorgesehen.
- Keine unnötigen Animationen oder Pflicht-Registrierung.

## 7. Abgleich mit Anforderungen und Entwurfsdokumenten

| UI-Teil | Anforderungen / Grundlage |
|---|---|
| Turnierformular und Bestätigung beim Ersetzen | REQ-01, REQ-14, Detailregel D-02 |
| Mannschaftsliste, Namensregeln und Sperre | REQ-02–05, REQ-15, Detailregel D-03 |
| Spielrunden und Paarungen | REQ-06–07, Detailregel D-04 |
| Ergebniserfassung und Fehlermeldungen | REQ-08–09 |
| Ligatabelle / Gleichstandsregel | REQ-10–13, Detailregel D-01 |
| Lokale Anzeige ohne Konto | REQ-16–17, ADR-02, ADR-03 |

**Offene Konsistenzarbeit vor `v0.2`:** Die vier Detailentscheidungen aus `01_klassendiagramm.md` müssen, soweit nötig, in `05_anforderungen.md`, `04_user-stories.md` und `03_traceability.md` nachgeführt werden. Die Interviewwerte bleiben unverändert.

## 8. Übergabe an Claude für Phase 4

Claude soll die hier festgelegten funktionalen UI-Zustände und das **dunkelgrün-schwarze Design** als technische Vorlage verwenden. Die referenzierte Grafik ist eine **Designinspiration**; Priorität haben der korrekte Liga-Ablauf, lokale Datenspeicherung, Ergebnisvalidierung und die Ligatabelle. Trikotsymbole, Stadionbanner, animierte Effekte, Anstoßzeiten und andere zusätzliche Features dürfen den MVP **nicht vergrößern**. Für die Umsetzung sind **HTML, CSS und JavaScript ohne verpflichtendes Framework** vorgesehen; der konkrete Startweg und Coding-Standard werden noch festgelegt.

**Noch kein Quellcode, keine implementierte Oberfläche und keine bestandenen UI-Tests.**

## 9. Umsetzung (Nachtrag 06.12.2026, Issues #28–#30)

| Entwurf | Umsetzung | Datei |
|---|---|---|
| Kopfzeile mit Logo, Navigation, „Turnier erstellen“ | Schriftzug mit Ball-Symbol (eingebettetes SVG, offline). Navigation als Sprungmarken: Übersicht, Turnier, Spielplan & Ergebnisse, Ligatabelle | `src/index.html` |
| Übersicht | Titelbereich mit Name des aktuellen Turniers; ohne Stadionbild (laut §2.2 optional) | `src/index.html` |
| Turnier vorbereiten (§2.3) | Wie beschrieben, inklusive Dialog „Vorhandenes Turnier ersetzen?“, Hinweis 4 bis 8 und Sperrhinweis | `src/ui/turnier-ansicht.js` |
| Spielplan (§2.4) und Ergebnisse (§2.5) | **In einer Karte zusammengefasst:** Reiter je Runde, Endstand direkt beim Spiel eintragen bzw. korrigieren, Meldung am Spiel. Grund: kürzerer Weg für die Ergebniseingabe (NFR-03). | `src/ui/spielplan-ansicht.js` |
| Ligatabelle (§2.6) | Spalten wie REQ-13, Rang 1 grün hervorgehoben, Punkte als grünes Feld | `src/ui/tabellen-ansicht.js` |
| Farben und Gestaltung (§3), responsiv (§4) | Alle Farbwerte aus §3; ab 900 px Breite einspaltig | `src/styles.css` |

Im Browser geprüft (Chromium bei 1366 × 768, Testprotokoll TL-19): Der komplette Ablauf ist ohne horizontales Scrollen bedienbar. Edge, die Mobilansicht und die Messungen zu NFR-01 bis NFR-03 folgen in Phase 5.

