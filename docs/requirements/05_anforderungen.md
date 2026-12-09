# Detaillierte funktionale Anforderungen – MatchDay

**Modul:** Software Engineering · Hochschule Flensburg · WS 2026/27  
**Stand:** 02.12.2026 (Phase-3-Abgleich der bereits festgelegten Detailregeln) · **Status:** präzisierte Anforderungen, noch nicht implementiert oder getestet  
**Ablage:** `docs/requirements/05_anforderungen.md`  
**Quellen:** [Produktvision](01_vision.md) · [Zielbaum](03_ziele.md) · [Stakeholder](02_stakeholder.md) · [User Stories](04_user-stories.md) · [Interviews](erhebung/interview-gesamtauswertung-fuer-claude.md) · [Systemvergleich](erhebung/systemvergleich.md)

> **Endstand (09.12.2026):** Umgesetzt und getestet. Die Nachweise stehen in der [Traceability-Matrix](../03_traceability.md) und den [Akzeptanztests](../testing/03_akzeptanztests.md); der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Ziel, Geltungsbereich und Leseregeln

**Leitentscheidung des Projektverfassers (18.11.2026):** Die erste lauffähige Version von MatchDay konzentriert sich auf kleine Hobby-Fußballturniere im **Liga-Modus**. Ein zuverlässig funktionierender Spielplan, korrekte Ergebnisse und eine übersichtliche, automatisch berechnete Ligatabelle haben Vorrang vor zusätzlichem Funktionsumfang.

- **MVP / MUSS:** Turnier und Teams anlegen, **einfaches Jeder-gegen-jeden** (jede Paarung genau einmal), Endstände erfassen und korrigieren, Liga-Rangliste anzeigen sowie Daten auf demselben Gerät erhalten.
- **Nicht Bestandteil des MVP:** K.-o.-Turnierbaum, kombinierte Gruppenphase/K.-o.-Runden, Rückrunde, Tor-für-Tor-Live-Erfassung, einzelne Spieler-/Kartenstatistiken, Benutzerkonten, Veröffentlichung als Online-Plattform.
- **K.-o.-Modus:** allenfalls **optionale spätere Erweiterung** nach erfolgreichem Abschluss und Test des MVP; **nicht** als Pflicht, Zusage oder Akzeptanzkriterium für Release v1.0 behandeln.
- **Präzisierung:** `REQ-xx` bezeichnet eine funktionale Anforderung. `US-xx` und `AK-xx-xx` stammen aus [04_user-stories.md](04_user-stories.md); Ziel-IDs `Zx` aus [03_ziele.md](03_ziele.md). Konkrete **Qualitätsanforderungen und Randbedingungen** stehen im Dokument `07_nichtfunktional.md`, die endgültige MoSCoW-Begründung in `09_priorisierung.md`.
- **Phase 3, 01.12.2026:** Die Entscheidungen `D-01` (Wettbewerbsrang `1, 1, 3` und alphabetische Anzeige bei vollständigem Gleichstand), `D-02` (genau ein gespeichertes Turnier; Ersetzen nur nach ausdrücklicher Bestätigung), `D-03` (Trimmen von Teamnamen; case-insensitive Eindeutigkeit) und `D-04` (Jeder-gegen-jeden in Spielrunden, ohne Kalenderbezug) sind verbindlich. Sie präzisieren vorhandene REQ-IDs, es werden keine neuen Funktionen außerhalb des MVP hinzugefügt.
- **Phase 4, 03.12.2026:** Die Entscheidung `D-05` (höchstens 8 Mannschaften: eine neunte Mannschaft wird bereits beim Hinzufügen abgelehnt; während der Vorbereitung sind weniger als 4 Mannschaften erlaubt) ist verbindlich. Sie präzisiert `REQ-02` und `REQ-05` und fügt keine neue Funktion hinzu.
- **06.12.2026 (Rückmeldung Prof. Petersen):** User Story US-01 und ihre Akzeptanzkriterien AK-01-01 bis AK-01-04 wurden in `REQ-01` zusammengeführt, damit „Turnier anlegen“ nur an einer Stelle beschrieben ist. Alle IDs bleiben erhalten.
- **Reifegrad:** Bestätigte Kernfunktionen sind fachlich gewollt. Die Entscheidungen `OFF-01` (4–8 Teams) und `OFF-04` (Teamsperre nach Spielplanerstellung) wurden am 18.11.2026 vom Projektverfasser bestätigt. `OFF-03` (vollständiger Gleichstand) wurde ebenfalls am 18.11.2026 bestätigt: Bei identischen Punkten, identischer Tordifferenz und identischen erzielten Toren wird derselbe Tabellenplatz vergeben.

## 2. Übersicht und Zuordnung

| ID-Bereich | Teilbereich | User Stories | Ziel |
|---|---|---|---|
| REQ-01–REQ-05 | Turnier und Mannschaften | US-01, US-02, US-03 | Z1 |
| REQ-06–REQ-07 | Liga-Spielplan | US-03, US-08 | Z2 |
| REQ-08–REQ-09 | Ergebnisse | US-04, US-05 | Z2 |
| REQ-10–REQ-13 | Ligatabelle und Rangfolge | US-06, US-07, US-08 | Z3 |
| REQ-14–REQ-17 | Datenerhalt, einfache und lokale Nutzung | US-02, US-08, US-09 | Z4 |

## 3. Funktionale Anforderungen (MVP)


### Vorbereitung

#### REQ-01 – Turnier anlegen (zusammengeführt mit US-01 und Akzeptanzkriterien)

*Seit 06.12.2026 stehen User Story, Anforderung und Akzeptanzkriterien zu „Turnier anlegen“ nur noch hier (Rückmeldung Prof. Petersen: Dopplung zwischen `04_user-stories.md` und `05_anforderungen.md`). IDs bleiben unverändert.*

**User Story US-01 (Epic EP-01):** Als **Turnierleitung** möchte ich **ein Turnier mit einem Namen anlegen**, damit **ich die Turnierorganisation beginnen kann**.

**Anforderung (MUSS):** Das System muss der Turnierleitung ermöglichen, ein Liga-Turnier mit einem nicht leeren Namen anzulegen. Da nur ein Turnier gespeichert werden darf, muss das System vor dem Ersetzen eines vorhandenen Turniers ausdrücklich um Bestätigung bitten. Bei Abbruch oder fehlgeschlagener Speicherung bleibt das bisherige Turnier erhalten.

**Akzeptanzkriterien (zugleich Testgrundlage für TC-01):**
- **AK-01-01:** Bei Eingabe eines Turniernamens kann ein Turnier erstellt werden; z. B. lässt sich „Freitagscup“ anlegen.
- **AK-01-02:** Nach dem Anlegen ist der Turniername in der Anwendung sichtbar.
- **AK-01-03:** Eine Eingabe ohne Turniernamen oder nur aus Leerzeichen wird nicht als gültiges Turnier übernommen; das System zeigt eine verständliche Meldung.
- **AK-01-04:** Ist bereits ein Turnier gespeichert, wird vor dem Ersetzen ausdrücklich gefragt (D-02). Beispiel: Beim Anlegen von „Hallencup“ bei vorhandenem „Freitagscup“ fragt die App nach; Abbrechen oder ein Speicherfehler lässt „Freitagscup“ unverändert, bestätigtes und erfolgreiches Speichern ersetzt es.

**Zielbezug:** Z1.1 · **Use Case:** UC-01  
**Quelle:** Projektkonzept; INT-02 B1  
**Status:** Bestätigter MVP-Umfang; `D-02` (01.12.2026) ergänzt

#### REQ-02 – Mannschaften hinzufügen

**Anforderung (MUSS):** Das System muss der Turnierleitung ermöglichen, vor der Spielplanerstellung Mannschaften hinzuzufügen. Das System entfernt Leerzeichen am Anfang und Ende; danach darf der Name nicht leer sein. Doppelte Namen werden beim Vergleich ohne Unterscheidung der Groß-/Kleinschreibung abgewiesen. Die gewählte Groß-/Kleinschreibung bleibt für die Anzeige erhalten.

**Prüfbeispiel / spätere Testgrundlage:** `  Team Rot  ` wird als `Team Rot` angezeigt; `team rot` wird anschließend als doppelter Name abgewiesen. Nur Leerzeichen werden ebenfalls abgelehnt. Sind bereits 8 Mannschaften erfasst, wird eine neunte abgelehnt (D-05).

**Verknüpfung:** US-02 / AK-02-01  
**Quelle:** Projektkonzept; INT-02 B1/D7  
**Status:** `D-03` am 01.12.2026 bestätigt (nicht mehr nur Umsetzungsvorschlag); `D-05` am 03.12.2026 ergänzt

#### REQ-03 – Mannschaft umbenennen

**Anforderung (MUSS):** Das System muss der Turnierleitung ermöglichen, den Namen einer Mannschaft vor der Spielplanerstellung zu ändern. Für den neuen Namen gelten dieselben Bereinigungs- und Eindeutigkeitsregeln wie bei `REQ-02`; die unveränderte Mannschaft darf sich selbst beim Doppelnamensvergleich nicht blockieren.

**Prüfbeispiel / spätere Testgrundlage:** „Team Rot“ wird zu `  Team Blau  ` umbenannt und als „Team Blau“ angezeigt. Wenn „Team Blau“ schon für eine andere Mannschaft existiert, wird „team blau“ als neuer Name abgelehnt.

**Verknüpfung:** US-02 / AK-02-02  
**Quelle:** Projektkonzept; INT-01 D7, INT-02 D7  
**Status:** Bestätigter MVP-Umfang

#### REQ-04 – Mannschaft entfernen

**Anforderung (MUSS):** Das System muss der Turnierleitung ermöglichen, eine Mannschaft vor der Spielplanerstellung aus dem Turnier zu entfernen.

**Prüfbeispiel / spätere Testgrundlage:** Nach Entfernen von „Team Blau“ erscheint das Team nicht mehr in der Liste.

**Verknüpfung:** US-02 / AK-02-03  
**Quelle:** Projektkonzept; INT-01/02 D7  
**Status:** Bestätigter MVP-Umfang

#### REQ-05 – Zulässige Mannschaftszahl prüfen

**Anforderung (MUSS):** Wenn die Turnierleitung einen Spielplan erzeugen möchte, muss das System prüfen, ob die gewählte Anzahl Mannschaften innerhalb der für Version 1 festgelegten Grenzen liegt.

**Prüfbeispiel / spätere Testgrundlage:** Zulässig sind **4 bis 8 Teams** (einschließlich 4 und 8); mit 3 oder 9 Teams muss das System die Spielplanerstellung ablehnen und einen verständlichen Hinweis anzeigen.

**Verknüpfung:** US-03 / AK-03-01, AK-03-02  
**Quelle:** INT-01/02/03 D1; Projektumfang  
**Status:** **OFF-01 bestätigt am 18.11.2026**: zulässig sind 4 bis 8 Mannschaften. **D-05 (03.12.2026):** Mehr als 8 Mannschaften werden schon beim Hinzufügen verhindert; die Prüfung bei der Spielplanerstellung bleibt als zusätzliche Sicherung.


### Spielplan

#### REQ-06 – Jeder-gegen-jeden-Spielplan generieren

**Anforderung (MUSS):** Das System muss aus den Mannschaften automatisch einen Liga-Spielplan erzeugen, in dem jede unterschiedliche Paarung genau einmal vorkommt. Die Begegnungen müssen Spielrunden mit fortlaufender Nummer zugeordnet werden. Innerhalb einer Runde darf jede Mannschaft höchstens einmal spielen; bei ungerader Mannschaftszahl muss je Runde genau eine Mannschaft spielfrei sein. Spielrunden sind keine Kalendertage und enthalten keine verpflichtenden Uhrzeiten.

**Prüfbeispiel / spätere Testgrundlage:** 4 Teams → 6 Spiele in 3 Runden; 5 Teams → 10 Spiele in 5 Runden mit einer spielfreien Mannschaft je Runde; 8 Teams → 28 Spiele in 7 Runden. Keine doppelten Paarungen, Selbstbegegnungen oder zwei Spiele derselben Mannschaft innerhalb einer Runde.

**Verknüpfung:** US-03 / AK-03-01 bis AK-03-03  
**Quelle:** Projektkonzept; INT-01/02 D2  
**Status:** Bestätigter MVP-Umfang: einfache Runde

#### REQ-07 – Spielplan sichtbar anzeigen

**Anforderung (MUSS):** Das System muss die erzeugten Begegnungen nach Spielrunden gruppiert mit den Mannschaftsnamen und dem jeweiligen Ergebnisstatus anzeigen. Eine Runde bezeichnet eine organisatorische Reihenfolge, keinen Kalendertag.

**Prüfbeispiel / spätere Testgrundlage:** Alle 10 Paarungen bei 5 Teams sind in 5 Spielrunden sichtbar; Spiele ohne Ergebnis erscheinen als noch nicht gewertet. Eine Anzeige „Spielfrei“ kann die ungerade Teamzahl erläutern.

**Verknüpfung:** US-08 / AK-08-01  
**Quelle:** INT-01 B4/E2; INT-03 B4/E5  
**Status:** Bestätigter MVP-Umfang


### Ergebnisse

#### REQ-08 – Endstand eines Spiels erfassen

**Anforderung (MUSS):** Das System muss für eine Begegnung zwei nichtnegative ganze Torzahlen als Endstand speichern können; fehlende, negative und nicht ganzzahlige Werte dürfen nicht als Ergebnis gespeichert werden; die Anwendung zeigt dafür eine verständliche Fehlermeldung.

**Prüfbeispiel / spätere Testgrundlage:** 0:0 und 2:1 werden gespeichert; -1:2, 1,5:0 und leere Eingaben werden abgewiesen.

**Verknüpfung:** US-04 / AK-04-01 bis AK-04-03  
**Quelle:** Projektkonzept REQ-04 (Vorentwurf); INT-01/02 C2  
**Status:** Bestätigter MVP-Umfang

#### REQ-09 – Gespeicherten Endstand korrigieren

**Anforderung (MUSS):** Das System muss ein vorhandenes Spielergebnis ersetzen können und daraufhin alle davon abhängigen Tabellenwerte aus dem aktuellen Ergebnisbestand neu berechnen.

**Prüfbeispiel / spätere Testgrundlage:** Aus 2:1 wird 1:1. Die vorherigen drei Siegpunkte entfallen; beide Teams haben danach einen Punkt aus dem Spiel.

**Verknüpfung:** US-05 / AK-05-01 bis AK-05-03  
**Quelle:** INT-02 D6/C2; Projektkonzept  
**Status:** Bestätigter MVP-Umfang


### Tabelle

#### REQ-10 – Spielpunkte berechnen

**Anforderung (MUSS):** Das System muss für jedes gewertete Ligaspiel drei Punkte für den Sieger, je einen Punkt bei Unentschieden und null Punkte für den Verlierer berücksichtigen; ungewertete Spiele dürfen nicht mitgezählt werden.

**Prüfbeispiel / spätere Testgrundlage:** 2:1 → 3/0 Punkte; 1:1 → 1/1; Spiel ohne Ergebnis → 0 zusätzliche Punkte und kein zusätzliches absolviertes Spiel.

**Verknüpfung:** US-06 / AK-06-01, AK-06-03  
**Quelle:** INT-01/02/03 D4  
**Status:** Bestätigter MVP-Umfang

#### REQ-11 – Ligastatistik berechnen

**Anforderung (MUSS):** Das System muss je Mannschaft aus den gewerteten Spielen die Anzahl Spiele, Siege, Unentschieden, Niederlagen, erzielte Tore, Gegentore, Tordifferenz und Punkte berechnen.

**Prüfbeispiel / spätere Testgrundlage:** Nach einem 2:1-Sieg: SP=1, S=1, U=0, N=0, T=2, GT=1, TD=+1, PKT=3.

**Verknüpfung:** US-06 / AK-06-02; US-08 / AK-08-02  
**Quelle:** INT-01 B4/E2; INT-02 C2; Projektkonzept  
**Status:** Bestätigter MVP-Umfang

#### REQ-12 – Tabelle nach definierten Kriterien sortieren

**Anforderung (MUSS):** Das System muss die Ligatabelle absteigend nach Punkten, danach nach Tordifferenz und danach nach erzielten Toren sortieren. Stimmen bei zwei oder mehr Mannschaften alle drei Werte überein, muss das System denselben Tabellenplatz anzeigen, die Teams innerhalb dieser gleichrangigen Gruppe alphabetisch anzeigen und darf keinen eindeutigen Sieger bestimmen. Der folgende Rang entspricht der Zahl der darüber platzierten Mannschaften plus eins (Wettbewerbsrang, z. B. `1, 1, 3`).

**Prüfbeispiel / spätere Testgrundlage:** Bei Punktgleichheit entscheidet zuerst höhere TD, dann höhere Anzahl erzielter Tore. Bei vollständigem Gleichstand zweier Erstplatzierter werden beide auf Platz 1 (alphabetisch innerhalb der Gruppe) und der nächste auf Platz 3 angezeigt: `1, 1, 3`.

**Verknüpfung:** US-07 / AK-07-01, AK-07-02  
**Quelle:** Projektkonzept REQ-05 (Vorentwurf); INT-01/02/03 D5  
**Status:** Sortierung nach Punkten → Tordifferenz → erzielten Toren bestätigt. **OFF-03 am 18.11.2026 bestätigt:** Bei Gleichheit aller drei Werte wird ein *geteilter Tabellenplatz* ohne automatisch ermittelten Sieger vergeben. Die alphabetische Anzeige innerhalb eines vollständigen Gleichstands ist nach `D-01` vom 01.12.2026 verpflichtend und beeinflusst den geteilten Rang nicht.

#### REQ-13 – Aktuelle Ligatabelle anzeigen

**Anforderung (MUSS):** Das System muss der Turnierleitung die Tabelle als übersichtliche Rangliste mit den Spalten Platz, Mannschaft, SP, S, U, N, T, GT, TD und PKT anzeigen und nach dem Speichern eines Ergebnisses aktualisieren.

**Prüfbeispiel / spätere Testgrundlage:** Ein neu gespeichertes 2:1 erscheint unmittelbar in Punkten, Toren und Rangfolge, ohne dass die Tabelle manuell neu berechnet werden muss.

**Verknüpfung:** US-06, US-07, US-08 / AK-08-02  
**Quelle:** INT-01 B4/E2; INT-02 C2/F1; Nutzerentscheidung 18.11.2026  
**Status:** Bestätigter MVP-Umfang; Bundesliga-artige Darstellung


### Daten und Bedienung

#### REQ-14 – Turnierdaten lokal erhalten

**Anforderung (MUSS):** Das System muss genau ein Turnier (Name, Mannschaften, erzeugter Spielplan, Spielrunden und Ergebnisse) im gleichen unterstützten Browser nach einem Neuladen sowie nach Schließen und erneutem Öffnen an derselben lokalen Anwendungsadresse wiederherstellen, sofern der Browserspeicher nicht gelöscht wurde. Beim Ersetzen eines bestehenden Turniers sind die Bestätigungsregeln aus `REQ-01` einzuhalten.

**Prüfbeispiel / spätere Testgrundlage:** Turnier mit 5 Teams und zwei Ergebnissen speichern und Seite neu laden: Rundenzuordnung, Spiele, Ergebnisse und daraus berechnete Tabelle bleiben erhalten. Es existiert nicht gleichzeitig ein zweites gespeichertes Turnier. Bei abgebrochenem Ersetzen bleibt das erste erhalten.

**Verknüpfung:** US-09 / AK-09-01 bis AK-09-03  
**Quelle:** Projektkonzept NFR-02 (Vorentwurf); 01_vision.md  
**Status:** Bestätigter MVP-Umfang; `D-02` vom 01.12.2026 und ADR-02 berücksichtigt; Umsetzung und Tests stehen aus

#### REQ-15 – Teamänderungen nach Spielplanerstellung begrenzen

**Anforderung (MUSS):** Falls der Spielplan bereits erstellt wurde, muss das System Änderungen an der Mannschaftsliste verhindern und den Grund dafür verständlich anzeigen, damit bestehende Begegnungen nicht ungültig werden.

**Prüfbeispiel / spätere Testgrundlage:** Nach Erzeugung des Spielplans ist „Team entfernen“ nicht ausführbar; die App erklärt die Einschränkung.

**Verknüpfung:** US-02 / OFF-04  
**Quelle:** INT-01/02 D7; bewusste Vereinfachung für kleines MVP  
**Status:** **OFF-04 bestätigt am 18.11.2026:** Mannschaftsliste nach Spielplanerstellung gesperrt

#### REQ-16 – Anzeige ohne Nutzerkonto

**Anforderung (MUSS):** Das System muss es ermöglichen, den Spielplan, die gespeicherten Ergebnisse und die Tabelle auf dem Gerät der Turnierleitung ohne Anmeldung anzusehen.

**Prüfbeispiel / spätere Testgrundlage:** Nach Aufruf der lokalen Webanwendung wird die Tabelle angezeigt, ohne dass ein Login erforderlich ist.

**Verknüpfung:** US-08 / AK-08-01 bis AK-08-03  
**Quelle:** Projektkonzept; 02_stakeholder.md NR-02  
**Status:** Bestätigter MVP-Umfang; kein Online-Portal

#### REQ-17 – Kernfunktionen ohne Internet nutzen

**Anforderung (MUSS):** Nach dem vorgesehenen lokalen Start muss MatchDay ohne aktive Internetverbindung das lokal gespeicherte Turnier anzeigen, Teams vor der Spielplanerstellung verwalten, Spielpläne generieren, Endstände eingeben oder korrigieren und Tabellen berechnen können. Für diese Kernfunktionen darf keine Netzverbindung zu einem externen Dienst erforderlich sein.

**Prüfbeispiel / spätere Testgrundlage:** Anwendung lokal starten, Internetverbindung trennen, ein Turnier mit 4 Teams anlegen, Spielplan erzeugen, Ergebnis eintragen und Tabelle kontrollieren. Kein Online-Konto und kein externer Dienst werden benötigt.

**Verknüpfung:** US-09 / AK-09-04 (ergänzt) · Z4.1 · RB-01 / RB-05  
**Quelle:** Projektkonzept (lokale Web-App); ursprünglicher NFR-04; fachliche Neueinordnung nach Professorengespräch 20.11.2026  
**Status:** **Korrekturentwurf** für den Requirements-Review; technisch im Architekturentwurf absichern

## 4. Fachliche Berechnungsregeln

| Regel | Festlegung für das Liga-MVP |
|---|---|
| Paarungen und Spielrunden | Bei `n` Teams entstehen genau `n × (n − 1) / 2` Begegnungen, jede Paarung einmal. Die Spiele werden in Spielrunden verteilt: pro Team höchstens ein Spiel je Runde; bei ungerader Teamzahl ein spielfreies Team je Runde. Runde ≠ Kalendertag. |
| Ungewertetes Spiel | Kein Endstand gespeichert; beeinflusst Spiele, Siege, Unentschieden, Niederlagen, Tore und Punkte nicht. |
| Sieg/Unentschieden/Niederlage | 3 / 1 / 0 Punkte. |
| Tordifferenz | `erzielte Tore − Gegentore`. |
| Tabellenreihenfolge | Punkte → Tordifferenz → erzielte Tore (jeweils absteigend). Bei Gleichheit aller drei Kriterien teilen die Mannschaften denselben Rang; innerhalb der Gruppe zwingend alphabetische Anzeige. Der Folgerang zählt die vorherigen Teams mit (`1, 1, 3`). |
| Teamnamen | Rand-Leerzeichen entfernen; doppelte Namen ohne Berücksichtigung der Groß-/Kleinschreibung verhindern; Anzeigeschreibweise behalten. |
| Speicherung | Genau ein Turnier im Browser; neues Turnier ersetzt vorhandenes nur nach Bestätigung und erfolgreichem Speichern. |
| Eingabe | Es werden **Endergebnisse**, nicht Einzelereignisse pro Tor/Spieler, gespeichert. |

**Fachliche Referenz zur Tabellenreihenfolge (externe Recherche, 18.11.2026):** Die Deutsche Fußball Liga verwendet bei Punktgleichheit zunächst Tordifferenz und erzielte Tore, danach weitere Kriterien wie den direkten Vergleich; nur im seltenen vollständigen Gleichstand kommt nach allen weiteren Kriterien ein Entscheidungsspiel infrage. Auch der Norddeutsche Fußball-Verband nennt Tordifferenz und erzielte Tore an erster Stelle. **MatchDay übernimmt bewusst nur die ersten beiden Kriterien nach Punkten.** Die Regel zur *geteilten Platzierung* ist ein eigener Vorschlag für das einfache Hobbyturnier-MVP und **keine Behauptung über die Bundesliga-Regel**. Quellen: [Bundesliga/DFL – Saisonfinale 2025/26](https://www.bundesliga.com/de/bundesliga/news/dfl-informationen-saisonfinale-2025-26-meisterehrungen-37369), [Norddeutscher Fußball-Verband – Spielordnung § 11 Abs. 3–5](https://www.nordfv.de/der-nfv/satzung-ordnungen/spielordnung/).

## 5. Entscheidungen und noch offene Randfragen

| ID | Frage | Pragmatischer Vorschlag für die erste Version | Freigabe |
|---|---|---|---|
| OFF-01 | Welche Mannschaftszahl ist zulässig? | **4 bis 8** Teams, entsprechend der Nutzerentscheidung; Grenze ist eine **Projektentscheidung**, kein Interviewkonsens. | **Bestätigt am 18.11.2026** |
| OFF-02 | Einfache Liga oder Hin-/Rückrunde? | **Nur eine Einfachrunde mit organisatorischen Spielrunden**; pro Team höchstens ein Spiel je Runde und bei ungerader Mannschaftszahl eine Freirunde je Runde. Keine automatische Anstoßzeit-, Datum- oder Pausenoptimierung. | **MVP-Richtung bestätigt** |
| OFF-03 | Was geschieht bei völlig identischen Punkten, TD und erzielten Toren? | **Gleichen Rang** ausweisen, innerhalb des Gleichstands alphabetisch sortieren (D-01, 01.12.2026) (ohne unterschiedliche sportliche Platzierung). Kein automatisch erzeugtes Entscheidungsspiel und kein künstlich bestimmter Sieger. | **Bestätigt am 18.11.2026** |
| OFF-04 | Teamänderungen nach Spielplanerstellung? | **Sperren**: Teams nur vor der Spielplanerstellung hinzufügen, entfernen und umbenennen (REQ-15). | **Bestätigt am 18.11.2026** |
| OFF-05 | Welche Browser/Geräte werden getestet? | Desktop-Browser als Mindestumfang; Smartphone-Ansicht nach verfügbarer Zeit prüfen. Konkrete messbare NFR in `07_nichtfunktional.md`. | **Konkretisiert in NFR-01** (Chrome und Edge, 1366 × 768) |

**Hinweis:** OFF-01, OFF-03 und OFF-04 sind vom Projektverfasser am 18.11.2026 bestätigt. Die Detaillierungen D-01 bis D-04 wurden am 01.12.2026 verbindlich festgelegt, D-05 am 03.12.2026. Die Browser-/Geräteanforderung OFF-05 ist in `07_nichtfunktional.md` als NFR-01 konkretisiert. Alle Anforderungen sind umgesetzt und geprüft (siehe Traceability-Matrix und Testbericht).

## 6. Spätere Erweiterungen (keine MVP-Anforderungen)

- **EXT-01 (KANN, nicht für v1.0 zugesagt):** K.-o.-Turnierbaum mit Weiterkommen des Siegers. Erst nach funktionierendem Liga-MVP und gesicherter Testabdeckung neu priorisieren.
- **EXT-02:** Hin- und Rückrunde sowie automatisierte Termin-/Pausenoptimierung.
- **EXT-03:** Spielerprofile, Torschützen, Karten, öffentliche Live-Ergebnisanzeige oder Anmeldung.

## 7. Prüfbarkeit, Abnahme und Nachverfolgbarkeit

- **Beispieltest A (Spielplan):** Fünf Teams → genau zehn Paarungen; jede Paarung einmal.
- **Beispieltest B (Ergebnis und Berechnung):** A gewinnt 2:1 gegen B → A: 3 Punkte, TD +1; B: 0 Punkte, TD −1.
- **Beispieltest C (Korrektur):** Ergebnis 2:1 in 1:1 ändern → beide Teams je 1 Punkt; frühere Werte dürfen nicht zusätzlich bestehen bleiben.
- **Beispieltest D (Datenerhalt):** Browser neu laden → Turnier, Teams, Spielplan, Ergebnisse und Tabelle erhalten.
- **Beispieltest E (Eingabe):** 0:0 zulässig; negative Tore und Dezimalwerte unzulässig.
- **Beispieltest F (vollständiger Gleichstand):** Zwei Mannschaften mit identischen Punkten, identischer TD und identischer Torzahl erhalten den gleichen Tabellenplatz; kein automatisch bestimmter Sieger oder Entscheidungsspiel.
- Im **Testkonzept** erhalten Tests später `TC-xx`-IDs. In `docs/03_traceability.md` werden die Ketten `Interview/Ziel → US → REQ → Entwurf/Code → TC` ergänzt. Noch **keine** Tests oder Programmierung als erledigt kennzeichnen.

## 8. Quellen, Abgrenzung und nächste Arbeitsschritte

- **Pflichtquelle:** Prof. Kai Petersen, *Individuelles Softwareprojekt – vom Anforderungsdokument zum Release*, WS 2026/27, insbesondere S. 1–4 (LZ1, lauffähiger Code, Tests, eindeutige IDs und Traceability).
- **Interviews:** INT-01, INT-02 und INT-03, besonders B/C/D/E/F; die genannten Funktionsprioritäten stammen aus drei Personen und sind nicht repräsentativ.
- **Projektunterlagen:** `01_vision.md`, `03_ziele.md`, `02_stakeholder.md`, `04_user-stories.md`, `erhebung/systemvergleich.md`.
- **Als Nächstes:** `06_use-cases.md` → `07_nichtfunktional.md` (einschließlich OFF-05) → `08_glossar.md` → `09_priorisierung.md` → Qualitätsreview/Traceability.
- **KI-Transparenz:** Entwurf von ChatGPT aus den genannten Dokumenten; finale Freigabe, ggf. Änderungen und spätere Tests liegen beim Projektverfasser. Am Ende der heutigen Sitzung in `docs/05_ki-nutzung.md` dokumentieren.
