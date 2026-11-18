# Epics, User Stories und Akzeptanzkriterien – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Stand:** 18.11.2026 · **Status:** Entwurf, vom Projektverfasser zu prüfen  
**Ablage:** `docs/requirements/user-stories.md`  
**Grundlagen:** [Vision](vision.md) · [Zielbaum](ziele.md) · [Stakeholder/Nutzerrollen](stakeholder.md) · [Interviews](erhebung/interview-gesamtauswertung-fuer-claude.md)

## 1. Was bedeuten die Begriffe?

- **Epic:** Großer Funktionsbereich, der aus mehreren kleineren Nutzerwünschen besteht.
- **User Story:** Ein Nutzerwunsch im Muster **„Als [Rolle] möchte ich [Funktion], damit [Nutzen].“**
- **Akzeptanzkriterium (AK):** Eine beobachtbare Bedingung, anhand der wir prüfen können, ob eine User Story erfüllt ist.

**Wichtige Abgrenzung:** Die folgenden Geschichten sind *fachliche Entwürfe*, keine bereits programmierten oder endgültig freigegebenen Anforderungen. Präzise Grenzen und Sonderregeln werden anschließend in `anforderungen.md` als `REQ-xx` festgelegt. Die Akzeptanzkriterien hier sind ein Ausgangspunkt für spätere Tests.

## 2. Übersicht der Epics

| Epic-ID | Funktionsbereich | Enthaltene User Stories | Zielbezug | Beleg |
|---|---|---|---|---|
| **EP-01** | Turnier und Mannschaften vorbereiten | US-01, US-02 | Z1, Z1.1, Z1.2 | Projektkonzept; INT-02 B1/D7 |
| **EP-02** | Spielplan automatisch erzeugen | US-03 | Z2, Z2.1 | INT-02 C3/D2/F1; INT-01 D2 |
| **EP-03** | Ergebnisse erfassen und korrigieren | US-04, US-05 | Z2, Z2.2 | INT-01 C1–C2; INT-02 C2/D6 |
| **EP-04** | Tabelle berechnen und Turnierstand anzeigen | US-06, US-07, US-08 | Z3, Z3.1, Z3.2 | INT-01 B4/C3; INT-02 C2/F1; alle D4 |
| **EP-05** | Turnierdaten lokal erhalten | US-09 | Z4, Z4.1 | Projektkonzept; Vision; INT-01–03 F2 |

## 3. User Stories und Akzeptanzkriterien

### US-01 – Turnier anlegen (EP-01)

**User Story:** Als **Turnierleitung** möchte ich **ein Turnier mit einem Namen anlegen**, damit **ich die Turnierorganisation beginnen kann**.

**Akzeptanzkriterien:**
- **AK-01-01:** Bei Eingabe eines Turniernamens kann ein Turnier erstellt werden.
- **AK-01-02:** Nach dem Anlegen ist der Turniername in der Anwendung sichtbar.
- **AK-01-03:** Eine Eingabe ohne Turniernamen wird nicht als gültiges Turnier übernommen (vorgeschlagene Eingabeprüfung).

**Zielbezug:** Z1.1 · **Quelle/Begründung:** Projektkonzept; INT-02 B1

### US-02 – Mannschaften verwalten (EP-01)

**User Story:** Als **Turnierleitung** möchte ich **Mannschaften hinzufügen, umbenennen und entfernen**, damit **die teilnehmenden Teams korrekt erfasst sind**.

**Akzeptanzkriterien:**
- **AK-02-01:** Vor der Spielplanerstellung kann eine Mannschaft mit Namen hinzugefügt und in der Liste angezeigt werden.
- **AK-02-02:** Der Name einer vorhandenen Mannschaft kann vor der Spielplanerstellung geändert werden.
- **AK-02-03:** Eine Mannschaft kann vor der Spielplanerstellung entfernt werden; sie erscheint anschließend nicht mehr in der Liste.

**Zielbezug:** Z1.2 · **Quelle/Begründung:** Projektkonzept; INT-01 D7; INT-02 D7; nach Spielplanerstellung: OFF-04

### US-03 – Liga-Spielplan erzeugen (EP-02)

**User Story:** Als **Turnierleitung** möchte ich **aus den erfassten Mannschaften automatisch einen Jeder-gegen-jeden-Spielplan erzeugen**, damit **ich die Begegnungen nicht selbst zusammenstellen muss**.

**Akzeptanzkriterien:**
- **AK-03-01:** Bei 4 Mannschaften erzeugt die App genau 6 unterschiedliche Begegnungen.
- **AK-03-02:** Bei 5 Mannschaften erzeugt die App genau 10 unterschiedliche Begegnungen.
- **AK-03-03:** Jedes mögliche Mannschaftspaar tritt genau einmal gegeneinander an; eine Mannschaft spielt nicht gegen sich selbst.

**Zielbezug:** Z2.1 · **Quelle/Begründung:** Projektkonzept; INT-02 C3/D2; INT-01 D2; Spielrunden/Pausen: OFF-02

### US-04 – Spielergebnis eintragen (EP-03)

**User Story:** Als **Turnierleitung** möchte ich **den Endstand eines Spiels erfassen**, damit **die Ergebnisse zuverlässig dokumentiert sind**.

**Akzeptanzkriterien:**
- **AK-04-01:** Für ein noch nicht gewertetes Spiel können zwei Torzahlen als Ergebnis eingegeben werden.
- **AK-04-02:** 0:0 wird als gültiges Ergebnis akzeptiert; negative oder nicht ganzzahlige Torzahlen werden zurückgewiesen.
- **AK-04-03:** Nach dem Speichern zeigt die Begegnung den eingetragenen Endstand an.

**Zielbezug:** Z2.2 · **Quelle/Begründung:** Projektkonzept REQ-04 (Entwurf); INT-01 C1/C2; INT-02 C2

### US-05 – Ergebnis korrigieren (EP-03)

**User Story:** Als **Turnierleitung** möchte ich **ein bereits gespeichertes Ergebnis nachträglich ändern**, damit **ich falsche Einträge berichtigen kann**.

**Akzeptanzkriterien:**
- **AK-05-01:** Ein gespeichertes Spielergebnis kann erneut geöffnet und bearbeitet werden.
- **AK-05-02:** Nach dem Speichern wird der zuvor angezeigte Endstand durch den neuen ersetzt.
- **AK-05-03:** Punkte, Tore und Tabellenstand werden anhand des korrigierten Ergebnisses neu berechnet.

**Zielbezug:** Z2.2 · **Quelle/Begründung:** Projektkonzept REQ-04 (Entwurf); INT-02 D6; INT-01 C2

### US-06 – Ligawerte berechnen (EP-04)

**User Story:** Als **Turnierleitung** möchte ich **Punkte und Torwerte automatisch aus Spielergebnissen berechnen lassen**, damit **ich nicht selbst rechnen muss**.

**Akzeptanzkriterien:**
- **AK-06-01:** Für einen Sieg erhält ein Team 3, für ein Unentschieden 1 und für eine Niederlage 0 Punkte.
- **AK-06-02:** Erzielte Tore, Gegentore und Tordifferenz (= erzielte Tore minus Gegentore) werden aus gewerteten Spielen berechnet.
- **AK-06-03:** Ein Spiel ohne gespeichertes Ergebnis verändert weder Punkte noch Torwerte.

**Zielbezug:** Z3.1 · **Quelle/Begründung:** INT-01/02/03 D4; INT-01 B4; INT-02 C2

### US-07 – Ligatabelle sortieren (EP-04)

**User Story:** Als **Turnierleitung** möchte ich **Mannschaften nach einer eindeutigen Regel in einer Tabelle ordnen**, damit **ich den aktuellen Tabellenstand nachvollziehen kann**.

**Akzeptanzkriterien:**
- **AK-07-01:** Mannschaften mit mehr Punkten stehen vor Mannschaften mit weniger Punkten.
- **AK-07-02:** Bei gleicher Punktzahl wird zunächst nach Tordifferenz und danach nach erzielten Toren sortiert (Vorschlag aus Projektkonzept; letzte Gleichstandsregel: OFF-03).

**Zielbezug:** Z3.2 · **Quelle/Begründung:** Projektkonzept REQ-05 (Entwurf); INT-01/02/03 D5; OFF-03

### US-08 – Spielplan, Ergebnisse und Tabelle ansehen (EP-04)

**User Story:** Als **Teilnehmende oder zuschauende Person** möchte ich **Spielplan, Ergebnisse und Tabelle auf dem verwendeten Gerät sehen**, damit **ich den Turnierverlauf verfolgen kann**.

**Akzeptanzkriterien:**
- **AK-08-01:** Die Anwendung zeigt den erzeugten Spielplan mit den Begegnungen an.
- **AK-08-02:** Erfasste Endstände und die aktuelle Tabelle sind sichtbar.
- **AK-08-03:** Das Anzeigen am Gerät der Turnierleitung erfordert keinen eigenen Benutzeraccount; ein öffentliches Live-Portal wird nicht zugesagt.

**Zielbezug:** Z3.2, Z4.2 · **Quelle/Begründung:** Projektkonzept; INT-01 B4/E2; INT-03 B4/E5; stakeholder.md NR-02

### US-09 – Turnierdaten nach Neuladen behalten (EP-05)

**User Story:** Als **Turnierleitung** möchte ich **ein begonnenes Turnier nach einem Neuladen auf demselben Gerät weiterverwenden**, damit **meine Eingaben nicht verloren gehen**.

**Akzeptanzkriterien:**
- **AK-09-01:** Nach dem Neuladen im gleichen unterstützten Browser sind Turniername und Mannschaften wieder vorhanden.
- **AK-09-02:** Ein bereits erzeugter Spielplan und gespeicherte Endstände bleiben nach dem Neuladen verfügbar.
- **AK-09-03:** Die daraus berechnete Tabelle entspricht nach dem Neuladen weiterhin den gespeicherten Ergebnissen.

**Zielbezug:** Z4.1 · **Quelle/Begründung:** Projektkonzept NFR-02 (Entwurf); Vision; INT-01/02/03 F2


## 4. Bewusst nicht als feste MVP-User-Stories aufgenommen

- Vollständiges K.-o.-System, Gruppenphase und Hin-/Rückrunde: wurden in Interviews genannt, sind für die erste Version aber **nicht zugesagt** (OFF-02).
- Spielerlisten, persönliche Torjäger- und Kartenstatistiken: besonders in offiziellen Turnieren interessant, bei den interviewten Hobbyturnieren aber weniger wichtig (OFF-06; Ø 8,3 Dollar für Spielerverwaltung).
- Öffentliche Online-Plattform, eigene Benutzerkonten oder App-Store-Veröffentlichung: außerhalb der aktuellen Produktvision.
- Live-Eingabe jedes Tores während des Spiels: Wunsch aus INT-02 C2, jedoch noch nicht verbindlich (OFF-06).

## 5. Entscheidungen, die später konkretisiert werden müssen

| ID | Offene Frage | Warum relevant? |
|---|---|---|
| **OFF-01** | Welche Mindest- und Höchstzahl von Teams wird unterstützt? | Befragte nennen unterschiedliche Höchstzahlen (10, 20, 32); Testfälle brauchen einen verbindlichen Wert. |
| **OFF-02** | Bleibt es bei einer Einfachrunde? Sind Spieltage/faire Pausen nötig? | Die Interviews nennen auch Hin-/Rückrunde und Pausenwünsche; erstes Ziel ist eine kleine Liga. |
| **OFF-03** | Welche letzte Regel gilt bei vollständigem Gleichstand? | Punkte, Tordifferenz und Tore reichen nicht immer für eine eindeutige Reihenfolge. |
| **OFF-04** | Sind Teamänderungen nach Spielplan- oder Ergebnisanlage erlaubt? | Die Wirkung auf bestehende Begegnungen und Ergebnisse muss festgelegt werden. |
| **OFF-05** | Welche Geräte und Browser unterstützt die erste Version? | Die Interviews nennen Handy, Tablet und PC; ein Testmaßstab fehlt noch. |
| **OFF-06** | Brauchen wir Tor-für-Tor-Eingabe oder individuelle Spielerstatistiken? | Zusatzaufwand gegenüber dem kleinen MVP; zunächst nicht im Kernumfang. |

**Nächster Schritt:** Diese Stories werden in `anforderungen.md` zu testbaren `REQ-xx` verfeinert. Nichtfunktionale Anforderungen (z. B. Bedienbarkeit, unterstützte Geräte, Leistung) folgen gesondert in `nichtfunktional.md`; die MoSCoW-Priorisierung erfolgt in `priorisierung.md`. Die endgültigen Entscheidungen trifft der Projektverfasser.

**Transparenz zur KI-Nutzung:** Die Stories und Akzeptanzkriterien sind von ChatGPT anhand des Projektkonzepts, der Interviews und der bisher erstellten MatchDay-Unterlagen als **Vorschläge** formuliert. Sie wurden nicht wortwörtlich von den Befragten vorgegeben und müssen vom Projektverfasser geprüft werden.
