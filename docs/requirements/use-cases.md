# Use Cases und Use-Case-Diagramm – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Stand:** 18.11.2026 · **Status:** fachlicher Entwurf für Phase 1 / v0.1  
**Ablage:** `docs/requirements/use-cases.md`  
**Quellen:** [Anforderungen](anforderungen.md) · [User Stories](user-stories.md) · [Stakeholder](stakeholder.md) · [Ziele](ziele.md) · [Interviewauswertung](erhebung/interview-gesamtauswertung-fuer-claude.md)

## 1. Zweck und Abgrenzung

Ein **Use Case (Anwendungsfall)** beschreibt, wie eine Nutzerrolle mit MatchDay zusammenarbeitet, um ein fachliches Ziel zu erreichen. Er enthält Auslöser, Vorbedingungen, normalen Ablauf, Alternativen und ein überprüfbares Ergebnis. Dies ist **keine** Implementierung; die Programmierung und Tests folgen in späteren Phasen.

- **MVP:** Einfache Fußballliga mit **4 bis 8 Teams**; jede Paarung genau einmal, Endstände und Bundesliga-artige Tabelle.
- **Regel bei Gleichstand:** Punkte → Tordifferenz → erzielte Tore; danach **geteilter Tabellenplatz**.
- **Teamänderungen:** Nach der Spielplanerstellung gesperrt.
- **Außerhalb des MVP:** K.-o.-Baum, Rückrunde, Login, öffentliches Live-Portal und Spielerstatistiken.

## 2. Akteure / Nutzerrollen

| Akteur | Aufgabe / Beteiligung |
|---|---|
| **Turnierleitung** (primär) | Legt Turniere an, verwaltet Mannschaften, erzeugt Spielpläne, erfasst/korrigiert Endstände und sieht Tabellen an. |
| **Teilnehmende / Zuschauer** (sekundär) | Können Spielplan, Ergebnisse und Tabelle **am Gerät der Turnierleitung** betrachten. Kein eigener Account, keine separate öffentliche Ansicht im MVP. |

## 3. Use-Case-Diagramm

Das folgende **Mermaid-Diagramm ist eine GitHub-kompatible, UML-orientierte Visualisierung**: Die ovalförmig dargestellten Knoten stellen Anwendungsfälle dar, Linien die Beteiligung von Akteuren. Es werden keine künstlichen `«include»`-/`«extend»`-Beziehungen eingeführt: Die sieben Anwendungsfälle sind jeweils eigenständige Nutzerziele.

```mermaid
flowchart LR
  actor["👤 Turnierleitung"]
  viewer["👥 Teilnehmende / Zuschauer<br/>(auf demselben Gerät)"]
  subgraph sys["MatchDay – Liga-MVP"]
    direction TB
    UC01(["UC-01: Turnier anlegen"])
    UC02(["UC-02: Mannschaften verwalten"])
    UC03(["UC-03: Spielplan erzeugen"])
    UC04(["UC-04: Ergebnis eintragen"])
    UC05(["UC-05: Ergebnis korrigieren"])
    UC06(["UC-06: Turnierstand ansehen"])
    UC07(["UC-07: Turnier fortsetzen"])
  end
  actor --- UC01
  actor --- UC02
  actor --- UC03
  actor --- UC04
  actor --- UC05
  actor --- UC06
  actor --- UC07
  viewer --- UC06
  classDef action fill:#EAF5F3,stroke:#3C938A,color:#163E44;
  classDef person fill:#F3F5F8,stroke:#7E96AB,color:#213A4B;
  class UC01,UC02,UC03,UC04,UC05,UC06,UC07 action;
  class actor,viewer person;
```

**Hinweis:** Wenn für die Bewertung ein streng formales UML-Stickfiguren-Diagramm verlangt wird, lässt sich diese fachlich gleiche Darstellung in draw.io übertragen. Die fachlichen Verknüpfungen und die Vorlagen unten bleiben identisch.

## 4. Überblick und Traceability

| Use Case | Kurzbezeichnung | Hauptakteur | Zugeordnete REQ-IDs |
|---|---|---|---|
| **UC-01** | Liga-Turnier anlegen | Turnierleitung | REQ-01 |
| **UC-02** | Mannschaften verwalten | Turnierleitung | REQ-02, REQ-03, REQ-04, REQ-15 |
| **UC-03** | Liga-Spielplan erzeugen | Turnierleitung | REQ-05, REQ-06, REQ-07, REQ-15 |
| **UC-04** | Spielergebnis eintragen | Turnierleitung | REQ-08, REQ-10, REQ-11, REQ-12, REQ-13 |
| **UC-05** | Gespeichertes Ergebnis korrigieren | Turnierleitung | REQ-09, REQ-10, REQ-11, REQ-12, REQ-13 |
| **UC-06** | Spielplan, Ergebnisse und Ligatabelle ansehen | Turnierleitung / Teilnehmende | REQ-07, REQ-10, REQ-11, REQ-12, REQ-13, REQ-16 |
| **UC-07** | Turnier nach Neuladen fortsetzen | Turnierleitung | REQ-14 |

## 5. Ausgefüllte Use-Case-Vorlagen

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

**Alternativen / Fehlerfälle:**
- A1: Der Name fehlt oder besteht nur aus Leerzeichen → Das System erklärt den Fehler; es wird kein Turnier angelegt.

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

**Alternativen / Fehlerfälle:**
- A1: Leerer oder doppelter Name → Hinweis und keine Übernahme.
- A2: Ein Spielplan existiert bereits → Teamänderungen sind gesperrt; das System erläutert den Grund.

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
3. Das System prüft die Anzahl der Teams (4–8).
4. Das System erzeugt für n Teams genau n × (n − 1) / 2 verschiedene Begegnungen.
5. Das System zeigt den Spielplan und sperrt anschließende Teamänderungen.

**Alternativen / Fehlerfälle:**
- A1: Weniger als 4 oder mehr als 8 Mannschaften → verständlicher Hinweis; kein Spielplan wird erzeugt.
- A2: Ungerade Mannschaftszahl (z. B. 5) → alle unterschiedlichen Paarungen entstehen trotzdem; keine zweite Runde.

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
5. Das System speichert den Endstand und aktualisiert die Tabelle.

**Alternativen / Fehlerfälle:**
- A1: Leere, negative oder nicht ganzzahlige Toreingabe → Eingabe ablehnen, bisheriger Datenstand unverändert.
- A2: 0:0 → gültiges Unentschieden; beide Teams erhalten je einen Punkt.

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
5. Das System ersetzt den bisherigen Endstand und berechnet Tabelle/Statistiken neu.

**Alternativen / Fehlerfälle:**
- A1: Ungültige Eingabe → altes Ergebnis behalten und Fehler anzeigen.
- A2: 2:1 wird in 1:1 geändert → vorherige drei Siegpunkte werden entfernt; beide Teams erhalten je einen Punkt.

**Nachbedingungen:**
- Der neue Endstand ersetzt den alten.
- Die Tabelle wird ausschließlich aus den aktuellen Ergebnissen neu berechnet.

**Beispiel für spätere Abnahme:** 2:1 → 1:1: keine doppelte Wertung; neue Rangfolge aus dem korrigierten Spiel.

### UC-06 – Spielplan, Ergebnisse und Ligatabelle ansehen

**Akteur(e):** Turnierleitung; Teilnehmende/Zuschauer am selben Gerät  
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

**Alternativen / Fehlerfälle:**
- A1: Ein Spiel hat noch kein Ergebnis → es wird als ungewertet dargestellt.
- A2: Identische Punkte, TD und Tore → beide Teams erhalten denselben Tabellenplatz; kein künstlich bestimmter Sieger.
- A3: Eine Person sieht die Anzeige auf dem Gerät der Turnierleitung → kein eigenes Login und kein öffentliches Live-Portal erforderlich.

**Nachbedingungen:**
- Die aktuellen Begegnungen, gespeicherten Endstände und die nach Regelwerk sortierte Tabelle werden angezeigt; Daten ändern sich dabei nicht.

**Beispiel für spätere Abnahme:** SP/S/U/N/T/GT/TD/PKT sichtbar; Punktgleichheit nach TD, danach Toren; völliger Gleichstand gleicher Platz.

### UC-07 – Turnier nach Neuladen fortsetzen

**Akteur(e):** Turnierleitung  
**Ziel / Nutzen:** Ein begonnenes Turnier im selben Browser und auf demselben Gerät weiterverwenden.  
**Auslöser:** Die Turnierleitung lädt die Webanwendung neu.  
**Priorität:** MUSS  
**Häufigkeit:** Bei jedem Neuladen eines angelegten Turniers  
**Bezug:** REQ-14 · US-09 · Z4.1  

**Vorbedingungen:**
- Ein Turnier wurde im selben unterstützten Browser angelegt und Daten wurden gespeichert.

**Hauptszenario (Normalablauf):**
1. Die Turnierleitung lädt die Anwendung erneut.
2. Das System liest die zuvor lokal gespeicherten Turnierdaten.
3. Das System stellt Turniername, Teams, Spielplan und Ergebnisse wieder her.
4. Das System stellt daraus die aktuelle Tabelle dar.

**Alternativen / Fehlerfälle:**
- A1: Keine gespeicherten Turnierdaten vorhanden → die Anwendung bietet eine neue Turnieranlage an; keine Daten werden erfunden.
- A2: Anderer Browser/anderes Gerät → identischer Datenstand ist nicht zugesagt.

**Nachbedingungen:**
- Turniername, Teamliste, Spielplan und Endstände sind wieder sichtbar; die Tabelle passt zu den gespeicherten Ergebnissen.

**Beispiel für spätere Abnahme:** 5 Teams und zwei Endstände speichern, neu laden: dieselben Teams/Ergebnisse/Tabelle bleiben erhalten.

## 6. Fachliche Hinweise / Grenzen

- **Eine Runde:** Nach dem Erzeugen des Plans gibt es bei `n` Teams `n(n−1)/2` Begegnungen; ungerade Teamzahlen sind zulässig. Eine Reihenfolge oder faire Pausenoptimierung wird **nicht** versprochen.
- **Tabelle:** Das automatische Berechnen ist Systemverhalten, keine eigenständige Benutzerhandlung. Es wird daher in UC-04, UC-05 und UC-06 beschrieben, nicht künstlich als eigener Akteur.
- **Gleichstand:** Teams mit identischen Punkten, identischer Tordifferenz und identischen erzielten Toren erhalten denselben Platz; keine automatische Entscheidungspartie.
- **Lokalität:** „Fortsetzen“ bedeutet Neuladen desselben Browsers auf demselben Gerät, nicht Cloud-Synchronisierung.
- **Darstellung:** Ein klares Liga-Tabellenlayout ist Pflicht; das exakte Aussehen eines fremden Fußballportals und dessen Vereinslogos werden nicht übernommen.

## 7. Offene fachliche Fragen und nächste Schritte

- In `nichtfunktional.md` werden konkrete Mindestanforderungen an den unterstützten Desktop-Browser, Reaktionszeiten und Bedienbarkeit festgelegt (OFF-05).
- Das Diagramm und die Abläufe dienen in Phase 3 als Grundlage für Sequenz-/Aktivitätsdiagramme, in Phase 5 für Akzeptanztests mit `TC-xx`-IDs.
- Das bestehende `user-stories.md` enthält in einem älteren Abschnitt noch OFF-01/OFF-03/OFF-04 als offene Fragen. Beim Requirements-Review mit `anforderungen.md` abgleichen; die bestätigten Entscheidungen stehen aktuell dort.
- Der K.-o.-Modus bleibt eine **optionale Erweiterung** und wird hier bewusst nicht als Use Case des MVP aufgenommen.

**Transparenz zur KI-Nutzung:** Die fachlichen Abläufe wurden mit ChatGPT aus den Interviews, den bestätigten REQ-IDs und der bisherigen Projektdokumentation als Entwurf formuliert. Der Projektverfasser muss sie prüfen; keine Implementierung oder Tests wurden hier durchgeführt.
