# Use Cases und UML-Use-Case-Diagramm – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Überarbeitung:** 27.11.2026, 06.12.2026 · **Status:** korrigiert nach Professorengesprächen vom 20.11.2026 und Anfang Dezember 2026 (jeder Alternativablauf nennt jetzt den Schritt des Hauptszenarios, an dem er abzweigt)  
**Ablage:** `docs/requirements/06_use-cases.md`  
**Grundlagen:** [Anforderungen](05_anforderungen.md) · [User Stories](04_user-stories.md) · [Stakeholder](02_stakeholder.md) · [Ziele](03_ziele.md) · [Interviewauswertung](erhebung/interview-gesamtauswertung-fuer-claude.md) · Requirements-Vorlesungsfolien (Abbildung 8: Use-Case-Diagramm; Tabelle 5: Beziehungstypen).

## 1. Ziel und Umfang

Use Cases beschreiben **fachliche Nutzerziele und Interaktionen**, nicht die Implementierung. Die ursprünglichen **sieben Hauptanwendungsfälle UC-01 bis UC-07 bleiben unverändert**; für den Hinweis des Professors werden ein abstrakter Oberanwendungsfall und wiederverwendete bzw. bedingte Teilabläufe ergänzt.

- **MVP:** lokale Liga-Web-App, 4–8 Mannschaften, einmal jeder gegen jeden, Endstände erfassen/korrigieren, automatische Ligatabelle, lokale Datenerhaltung.
- **Tabellenregeln:** Punkte → Tordifferenz → erzielte Tore; danach geteilter Tabellenplatz.
- **Teamsperre:** nach Spielplanerstellung keine Änderungen an der Mannschaftsliste.
- **Nicht Bestandteil des MVP:** K.-o.-Modus, Benutzerkonto, Online-Synchronisierung, Spielerstatistiken oder Hin-/Rückrunde.

## 2. Akteure

| Akteur | Bedeutung |
|---|---|
| **Turnierleitung** (primär) | Bedient MatchDay: Turnier/Teams vorbereiten, Spielplan erzeugen, Endstände bearbeiten und Tabelle ansehen. |

**Teilnehmende und Zuschauer** sind Stakeholder, **keine eigenen UML-Akteure** im MVP, wenn sie nur auf den Bildschirm der Turnierleitung schauen. Eine separate Smartphone-/Live-Ansicht mit Synchronisierung gehört nicht zum MVP.

## 3. UML-Use-Case-Diagramm

![MatchDay UML-Use-Case-Diagramm mit Generalisierung, include und extend](use-case-diagramm.png)

**Hinweis zur GitHub-Anzeige:** Die Bilddatei `use-case-diagramm.png` muss im **selben Ordner** wie `06_use-cases.md` liegen. Das Diagramm ist als UML-Grafik mit Akteur, Systemgrenze, Anwendungsfall-Ovalen sowie Beziehungspfeilen gezeichnet, nicht als bloßer Flowchart.

### 3.1 So sind die Beziehungen zu lesen

| UML-Beziehung | Quelle → Ziel | Warum passt das hier? |
|---|---|---|
| **Assoziation** (Linie) | Turnierleitung — Haupt-Use-Cases | Der Akteur löst sie aus bzw. interagiert damit. |
| **Generalisierung** (hohles Dreieck zum Oberfall) | UC-04 / UC-05 → **UC-G01 Ergebnisse verwalten** | Endstand *eintragen* und *korrigieren* sind zwei besondere Arten des Ergebnisverwaltens. UC-G01 ist abstrakt und nicht als zusätzlicher Bildschirm gemeint. |
| **`«include»`** (Pfeil zum stets benutzten Teilablauf) | UC-03 → **UC-11 Teamanzahl prüfen** | Bei jedem Versuch, einen Liga-Spielplan zu erzeugen, wird die Grenze von 4 bis 8 Teams geprüft. |
| **`«include»`** | UC-04 / UC-05 → **UC-08 Endstand prüfen und übernehmen** | Bei neuer Eingabe und Korrektur ist dieselbe Gültigkeitsprüfung und Übernahme erforderlich. |
| **`«include»`** | UC-08 → **UC-09 Tabelle aktualisieren** | Nach gültiger Übernahme eines Endstands wird die Tabelle neu berechnet; bei ungültiger Eingabe endet der Ablauf vor der Übernahme. |
| **`«extend»`** (Pfeil zum Basisfall) | UC-10 → **UC-08** | **Nur bei ungültigen Werten** wird der normale Eingabeablauf durch die Fehlerbehandlung erweitert; es werden keine falschen Daten gespeichert. |

**Unterschied:** `«include»` ist ein obligatorisch verwendeter Teilablauf, `«extend»` ein nur unter einer Bedingung auftretender Erweiterungsfall. Diese Notation folgt den Requirements-Folien; wir erfinden **keine** technische Benutzeranmeldung oder weitere Funktionen, nur um UML-Pfeile zu zeichnen.

### 3.2 Hauptanwendungsfälle und Anforderungszuordnung

| ID | Anwendungsfall | REQ-Bezug |
|---|---|---|
| UC-01 | Liga-Turnier anlegen | REQ-01 |
| UC-02 | Mannschaften verwalten | REQ-02, REQ-03, REQ-04, REQ-15 |
| UC-03 | Liga-Spielplan erzeugen | REQ-05, REQ-06, REQ-07, REQ-15 |
| UC-04 | Endstand eintragen | REQ-08, REQ-10 bis REQ-13 |
| UC-05 | Endstand korrigieren | REQ-09 bis REQ-13 |
| UC-06 | Spielplan, Ergebnisse, Tabelle ansehen | REQ-07, REQ-10 bis REQ-13, REQ-16 |
| UC-07 | Gespeichertes Turnier fortsetzen | REQ-14, REQ-17 |

**UC-G01 ist nur der abstrakte gemeinsame Oberanwendungsfall der Anwendungsfälle UC-04 und UC-05.** UC-08 bis UC-11 sind **Teilabläufe, keine neuen Produktfeatures** und führen nicht zu zusätzlichen REQ-IDs.

## 4. Beschreibung der ergänzten Teilabläufe

### UC-08 – Endstand prüfen und übernehmen (`«include»`)

**Eingebunden von:** UC-04, UC-05. **Bezug:** REQ-08, REQ-09.  
**Vorbedingung:** Eine Begegnung ist ausgewählt und zwei neue Torwerte wurden übermittelt.  
**Normalablauf:** (1) Beide Tore auf nichtnegative ganze Zahlen prüfen. (2) Bei gültigen Werten neuen Endstand für die Begegnung speichern bzw. vorhandenen ersetzen.  
**Fehlerfall / Erweiterungspunkt „Prüfung fehlgeschlagen“:** UC-10 wird ausgeführt, der bisherige Stand bleibt unverändert.  
**Nachbedingung bei Erfolg:** Ein gültiger Endstand ist aktuell gespeichert.

### UC-09 – Ligatabelle aktualisieren (`«include»`)

**Eingebunden von:** UC-08 **nach erfolgreicher Ergebnisübernahme**. **Bezug:** REQ-10 bis REQ-13.  
**Vorbedingung:** Ein gültiger Endstand wurde gespeichert oder korrigiert.  
**Normalablauf:** Nur gewertete Spiele berücksichtigen; SP/S/U/N/T/GT/TD/PKT aus allen aktuellen Endständen berechnen; nach Punkten, TD und Toren sortieren und bei vollständigem Gleichstand gleichen Rang darstellen.  
**Nachbedingung:** Die sichtbare Tabelle entspricht dem aktuellen Ergebnisbestand und enthält keine doppelte Wertung.

### UC-10 – Ungültige Eingabe behandeln (`«extend»`)

**Basisfall:** UC-08. **Bedingung:** Eine Toreingabe ist leer, negativ oder nicht ganzzahlig. **Bezug:** REQ-08, REQ-09.  
**Ablauf:** Verständlichen Fehlerhinweis anzeigen, keine ungültigen Daten übernehmen; bei einer Korrektur bleibt das vorherige Ergebnis bestehen.  
**Ergebnis:** Keine veränderte Tabellenwertung durch ungültige Eingaben.

### UC-11 – Zulässige Teamanzahl prüfen (`«include»`)

**Eingebunden von:** UC-03. **Bezug:** REQ-05.  
**Ablauf:** Vor Erzeugung des Spielplans prüfen, ob zwischen 4 und 8 Teams vorhanden sind.  
**Ergebnis:** Bei 4–8 Teams darf die einfache Liga generiert werden. Bei 3 oder 9 Teams kein Spielplan und verständlicher Hinweis.

## 5. Ausgefüllte Vorlagen der sieben Haupt-Use-Cases

### UC-01 – Liga-Turnier anlegen

**Akteur(e):** Turnierleitung  
**Ziel / Nutzen:** Ein benanntes Liga-Turnier für die Organisation vorbereiten.  
**Auslöser:** Die Turnierleitung wählt „Turnier anlegen“.  
**Priorität:** MUSS  
**Häufigkeit:** Einmal zu Beginn eines neuen Turniers  
**Bezug:** REQ-01 · US-01 · Z1.1  

**Vorbedingungen:**
- Die Anwendung ist geöffnet.

**Hauptszenario (Normalablauf):**
1. Die Turnierleitung startet die Turnieranlage.
2. Das System fordert den Turniernamen an.
3. Die Turnierleitung gibt einen Namen ein und bestätigt.
4. Das System prüft den Namen und zeigt das neue Turnier an.

**Alternativen / Fehlerfälle** (jeweils mit dem Schritt des Hauptszenarios, an dem sie abzweigen, und wohin der Ablauf danach geht):
- **A1 (zu Schritt 4):** Der Name fehlt oder besteht nur aus Leerzeichen → Das System erklärt den Fehler; es wird kein Turnier angelegt. Weiter mit Schritt 3.
- **A2 (zu Schritt 3):** Es ist bereits ein Turnier gespeichert → Das System fragt vor dem Ersetzen ausdrücklich nach (REQ-01, D-02). Bei Abbruch endet der Ablauf und das bisherige Turnier bleibt unverändert; bei Bestätigung weiter mit Schritt 4.

**Nachbedingungen:**
- Ein Turnier mit gültigem Namen ist angelegt und sichtbar.

**Beispiel für spätere Abnahme:** „Freitagscup“ wird erstellt; „   “ wird zurückgewiesen.

### UC-02 – Mannschaften verwalten

**Akteur(e):** Turnierleitung  
**Ziel / Nutzen:** Vor Spielplanerstellung eine korrekte Mannschaftsliste zusammenstellen.  
**Auslöser:** Die Turnierleitung öffnet die Mannschaftsverwaltung.  
**Priorität:** MUSS  
**Häufigkeit:** Mehrmals vor Spielplanerstellung  
**Bezug:** REQ-02, REQ-03, REQ-04, REQ-15 · US-02 · Z1.2  

**Vorbedingungen:**
- Ein Turnier wurde angelegt.
- Für das Turnier wurde noch kein Spielplan erstellt.

**Hauptszenario (Normalablauf):**
1. Die Turnierleitung öffnet die Teamliste.
2. Sie wählt „Hinzufügen“, „Umbenennen“ oder „Entfernen“.
3. Das System prüft bei Eingaben auf einen nicht leeren, im Turnier eindeutigen Namen.
4. Das System aktualisiert die Mannschaftsliste.

**Alternativen / Fehlerfälle** (jeweils mit dem Schritt des Hauptszenarios, an dem sie abzweigen, und wohin der Ablauf danach geht):
- **A1 (zu Schritt 3):** Leerer oder doppelter Name (ohne Beachtung der Groß-/Kleinschreibung, D-03) → Hinweis und keine Übernahme. Weiter mit Schritt 2.
- **A2 (zu Schritt 2):** Ein Spielplan existiert bereits → Hinzufügen, Umbenennen und Entfernen sind gesperrt; das System erläutert den Grund (REQ-15). Der Ablauf endet.
- **A3 (zu Schritt 3):** Beim Hinzufügen sind bereits 8 Mannschaften erfasst → die neunte wird mit Hinweis abgelehnt (D-05). Der Ablauf endet.

**Nachbedingungen:**
- Hinzufügen, Umbenennen oder Entfernen ist vor Spielplanerstellung gespeichert und sichtbar.

**Beispiel für spätere Abnahme:** Team Rot hinzufügen, in Team Blau umbenennen, entfernen; nach Spielplanerstellung gesperrt.

### UC-03 – Liga-Spielplan erzeugen

**Akteur(e):** Turnierleitung  
**Ziel / Nutzen:** Alle Begegnungen einer einfachen Jeder-gegen-jeden-Liga automatisch erstellen.  
**Auslöser:** Die Turnierleitung wählt „Spielplan erstellen“.  
**Priorität:** MUSS  
**Häufigkeit:** Einmal pro Turnier  
**Bezug:** REQ-05, REQ-06, REQ-07, REQ-15 · US-03 · Z2.1  

**Vorbedingungen:**
- Ein Turnier ist angelegt.
- Die Mannschaftsliste enthält vor der Erzeugung 4 bis 8 gültige Teams.

**Hauptszenario (Normalablauf):**
1. Die Turnierleitung öffnet den Bereich „Spielplan“.
2. Sie fordert die automatische Erzeugung an.
3. Das System prüft die Anzahl der Teams (4–8; gemeinsamer Prüfablauf UC-11).
4. Das System erzeugt für n Teams genau n × (n − 1) / 2 verschiedene Begegnungen.
5. Das System zeigt den Spielplan und sperrt anschließende Teamänderungen.

**Alternativen / Fehlerfälle** (jeweils mit dem Schritt des Hauptszenarios, an dem sie abzweigen, und wohin der Ablauf danach geht):
- **A1 (zu Schritt 3):** Weniger als 4 oder mehr als 8 Mannschaften → verständlicher Hinweis; kein Spielplan wird erzeugt. Der Ablauf endet.
- **A2 (zu Schritt 4):** Ungerade Mannschaftszahl (z. B. 5) → alle unterschiedlichen Paarungen entstehen trotzdem; in jeder Spielrunde ist genau eine Mannschaft spielfrei (D-04); keine Rückrunde. Weiter mit Schritt 5.
- **A3 (zu Schritt 2):** Es gibt bereits einen Spielplan → kein neuer Spielplan; das System nennt den Grund. Der Ablauf endet.

**Nachbedingungen:**
- Jede unterschiedliche Paarung liegt genau einmal als noch nicht gewertetes Spiel vor.
- Nach erfolgreicher Erstellung sind Änderungen an der Mannschaftsliste gesperrt.

**Beispiel für spätere Abnahme:** 4 Teams → 6 Begegnungen; 5 Teams → 10; keine Doppelung und kein Team gegen sich selbst.

### UC-04 – Spielergebnis eintragen

**Akteur(e):** Turnierleitung  
**Ziel / Nutzen:** Den Endstand einer bisher nicht gewerteten Begegnung dokumentieren.  
**Auslöser:** Die Turnierleitung wählt eine Begegnung ohne Endstand.  
**Priorität:** MUSS  
**Häufigkeit:** Nach jeder gespielten Begegnung  
**Bezug:** REQ-08, REQ-10, REQ-11, REQ-12, REQ-13 · US-04, US-06 · Z2.2, Z3.1  

**Vorbedingungen:**
- Ein Spielplan ist vorhanden.
- Die ausgewählte Begegnung ist noch nicht gewertet.

**Hauptszenario (Normalablauf):**
1. Die Turnierleitung öffnet eine noch ungewertete Begegnung.
2. Das System zeigt Eingaben für Tore beider Mannschaften.
3. Die Turnierleitung trägt die beiden Torzahlen ein.
4. Das System prüft beide Zahlen (nichtnegative ganze Zahlen).
5. Das System übernimmt den gültigen Endstand und aktualisiert die Tabelle (gemeinsame Abläufe UC-08 und UC-09).

**Alternativen / Fehlerfälle** (jeweils mit dem Schritt des Hauptszenarios, an dem sie abzweigen, und wohin der Ablauf danach geht):
- **A1 (zu Schritt 4):** Leere, negative oder nicht ganzzahlige Toreingabe → Eingabe ablehnen, bisheriger Datenstand unverändert (UC-10). Weiter mit Schritt 3.
- **A2 (zu Schritt 4):** 0:0 → gültiges Unentschieden; beide Teams erhalten je einen Punkt. Weiter mit Schritt 5.
- **A3 (zu Schritt 5):** Das Speichern im Browser schlägt fehl → verständliche Meldung; der zuletzt gespeicherte Stand bleibt erhalten, kein Erfolg wird angezeigt. Der Ablauf endet.

**Nachbedingungen:**
- Das gültige Ergebnis ist gespeichert und sichtbar.
- Statistiken und Ligatabelle werden aus allen gewerteten Ergebnissen neu berechnet.

**Beispiel für spätere Abnahme:** 2:1 → 3/0 Punkte und TD +1/−1; −1:2 und 1,5:0 werden abgewiesen.

### UC-05 – Gespeichertes Ergebnis korrigieren

**Akteur(e):** Turnierleitung  
**Ziel / Nutzen:** Einen fehlerhaften Endstand ersetzen, ohne falsch mitgezählte Punkte zurückzulassen.  
**Auslöser:** Die Turnierleitung wählt „Ergebnis bearbeiten“ für eine gewertete Begegnung.  
**Priorität:** MUSS  
**Häufigkeit:** Bei festgestelltem Eingabefehler  
**Bezug:** REQ-09, REQ-10, REQ-11, REQ-12, REQ-13 · US-05 · Z2.2, Z3  

**Vorbedingungen:**
- Ein Spielplan und ein bereits gespeicherter Endstand existieren.

**Hauptszenario (Normalablauf):**
1. Die Turnierleitung öffnet eine Begegnung mit vorhandenem Ergebnis.
2. Das System zeigt den gespeicherten Endstand.
3. Die Turnierleitung ändert die Torzahlen und bestätigt.
4. Das System prüft die neuen Werte.
5. Das System ersetzt den bisherigen Endstand und berechnet Tabelle/Statistiken neu (gemeinsame Abläufe UC-08 und UC-09).

**Alternativen / Fehlerfälle** (jeweils mit dem Schritt des Hauptszenarios, an dem sie abzweigen, und wohin der Ablauf danach geht):
- **A1 (zu Schritt 4):** Ungültige Eingabe → altes Ergebnis behalten und Fehler anzeigen (UC-10). Weiter mit Schritt 3.
- **A2 (zu Schritt 5):** 2:1 wird in 1:1 geändert → vorherige drei Siegpunkte werden entfernt; beide Teams erhalten je einen Punkt. Der Ablauf endet regulär.

**Nachbedingungen:**
- Der neue Endstand ersetzt den alten.
- Die Tabelle wird ausschließlich aus den aktuellen Ergebnissen neu berechnet.

**Beispiel für spätere Abnahme:** 2:1 → 1:1: keine doppelte Wertung; neue Rangfolge aus dem korrigierten Spiel.

### UC-06 – Spielplan, Ergebnisse und Ligatabelle ansehen

**Akteur(e):** Turnierleitung  
**Weitere Betroffene:** Teilnehmende/Zuschauer können die Anzeige am Gerät der Turnierleitung betrachten, bedienen die Anwendung aber im MVP nicht als eigene Akteure  
**Ziel / Nutzen:** Den aktuellen Turnierstand nachvollziehen.  
**Auslöser:** Eine Person öffnet die Spielplan- oder Tabellenansicht.  
**Priorität:** MUSS  
**Häufigkeit:** Während des Turniers wiederholt  
**Bezug:** REQ-07, REQ-10, REQ-11, REQ-12, REQ-13, REQ-16 · US-06, US-07, US-08 · Z3  

**Vorbedingungen:**
- Die Anwendung ist geöffnet.
- Ein Turnier ist angelegt; für die Spielplananzeige existiert ein erzeugter Plan.

**Hauptszenario (Normalablauf):**
1. Die Person öffnet die Spielplan- oder Tabellenansicht am vorhandenen Gerät.
2. Das System zeigt Begegnungen mit Status bzw. Endstand.
3. Das System zeigt die Tabelle mit Platz, Team, SP, S, U, N, T, GT, TD und PKT.
4. Das System sortiert absteigend nach Punkten, Tordifferenz und erzielten Toren.

**Alternativen / Fehlerfälle** (jeweils mit dem Schritt des Hauptszenarios, an dem sie abzweigen, und wohin der Ablauf danach geht):
- **A1 (zu Schritt 2):** Ein Spiel hat noch kein Ergebnis → es wird als ungewertet dargestellt. Weiter mit Schritt 3.
- **A2 (zu Schritt 4):** Identische Punkte, TD und Tore → beide Teams erhalten denselben Tabellenplatz (z. B. 1, 1, 3) und werden innerhalb der Gruppe alphabetisch angezeigt; kein künstlich bestimmter Sieger (D-01).
- **A3 (zu Schritt 1):** Eine Person sieht die Anzeige auf dem Gerät der Turnierleitung → kein eigenes Login und kein öffentliches Live-Portal erforderlich. Weiter mit Schritt 2.

**Nachbedingungen:**
- Die aktuellen Begegnungen, gespeicherten Endstände und die nach Regelwerk sortierte Tabelle werden angezeigt; Daten ändern sich dabei nicht.

**Beispiel für spätere Abnahme:** SP/S/U/N/T/GT/TD/PKT sichtbar; Punktgleichheit nach TD, danach Toren; völliger Gleichstand gleicher Platz.

### UC-07 – Turnier nach Neuladen fortsetzen

**Akteur(e):** Turnierleitung  
**Ziel / Nutzen:** Ein begonnenes Turnier im selben Browser und auf demselben Gerät weiterverwenden.  
**Auslöser:** Die Turnierleitung lädt die Webanwendung neu.  
**Priorität:** MUSS  
**Häufigkeit:** Bei jedem Neuladen eines angelegten Turniers  
**Bezug:** REQ-14, REQ-17 · US-09 · Z4.1  

**Vorbedingungen:**
- Ein Turnier wurde im selben unterstützten Browser angelegt und Daten wurden gespeichert.
- Für REQ-17 ist die lokale Startmethode verfügbar; Internetzugang ist nicht erforderlich.

**Hauptszenario (Normalablauf):**
1. Die Turnierleitung lädt die Anwendung erneut.
2. Das System liest die zuvor lokal gespeicherten Turnierdaten.
3. Das System stellt Turniername, Teams, Spielplan und Ergebnisse wieder her.
4. Das System stellt daraus die aktuelle Tabelle dar.

**Alternativen / Fehlerfälle** (jeweils mit dem Schritt des Hauptszenarios, an dem sie abzweigen, und wohin der Ablauf danach geht):
- **A1 (zu Schritt 2):** Keine gespeicherten Turnierdaten vorhanden → die Anwendung bietet eine neue Turnieranlage an (weiter mit UC-01); keine Daten werden erfunden.
- **A2 (zu Schritt 1):** Anderer Browser/anderes Gerät → identischer Datenstand ist nicht zugesagt. Der Ablauf endet.
- **A3 (zu Schritt 2):** Die gespeicherten Daten sind beschädigt oder haben ein unbekanntes Format → verständliche Meldung; die Daten werden nicht still überschrieben. Ein neues Turnier ersetzt sie nur nach ausdrücklicher Bestätigung (UC-01, A2).

**Nachbedingungen:**
- Turniername, Teamliste, Spielplan und Endstände sind wieder sichtbar; die Tabelle passt zu den gespeicherten Ergebnissen.

**Beispiel für spätere Abnahme:** 5 Teams und zwei Endstände speichern, neu laden: dieselben Teams/Ergebnisse/Tabelle bleiben erhalten.


## 6. Modellierungs- und Testhinweise

- **Ablaufhierarchie:** Vorbereiten → Spielplan erzeugen → Ergebnisse verwalten → Tabelle ansehen. Die Vererbung/Generalisierung wird nur dort benutzt, wo **echte fachliche Spezialisierungen** vorliegen (UC-04/UC-05).
- **Wiederverwendung:** UC-08 und UC-09 sind gemeinsam verwendete Teile; die Speicherung wird nicht doppelt als separate Produktfunktion konzipiert.
- **UML vs. spätere Technik:** Die Use Cases sind Anforderungssicht. Ob die Anwendung JavaScript-Funktionen, Module oder Klassen verwendet, entscheiden Architektur und Design. UML-Use-Case-Pfeile sind keine Funktionsaufrufe im Programmcode.
- **Fehlerfälle:** Beim Misserfolg von UC-08 wird UC-10 ausgelöst; UC-09 darf dann keine Punkte verändern.
- **Daten:** Nur ein Gerät / derselbe lokale Browser; keine Cloud-Synchronisierung. REQ-17 betrifft die Offline-Nutzbarkeit nach lokalem Start.
- **Ausblick:** In Phase 3 können UC-03 und UC-04/05 als zwei Aktivitäts-/Sequenzdiagramme vertieft werden. Testfälle bekommen später TC-IDs und werden in `docs/03_traceability.md` verbunden.
- **Fachliche Prüfung:** Professorenfeedback vom 20.11.2026 und Requirements-Folien zur Assoziation, Generalisierung, `«include»` und `«extend»` wurden berücksichtigt. Die konkrete Zuordnung der Fälle ist ein fachlicher **Entwurf**, der vor dem Tag v0.1 vom Projektverfasser geprüft werden muss.

**KI-Nutzung:** ChatGPT hat die UML-Beziehungen und die Darstellungsdatei aus den bestehenden sieben UC-Beschreibungen und den Anforderungen neu strukturiert. Keine Implementierung oder Tests durchgeführt. Der Projektverfasser prüft und übernimmt die Ergebnisse selbst.
