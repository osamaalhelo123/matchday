# Priorisierung – MatchDay (Phase 1)

**Projekt:** MatchDay · Software Engineering · WS 2026/27  
**Stand:** 28.11.2026 · **Status:** Korrektur nach Professorenfeedback für den Requirements-Review / Tag v0.1  
**Ablage:** `docs/requirements/09_priorisierung.md`

> **Endstand (09.12.2026):** Umgesetzt und getestet. Die Nachweise stehen in der [Traceability-Matrix](../03_traceability.md) und den [Akzeptanztests](../testing/03_akzeptanztests.md); der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Ziel und Methode

Diese Priorisierung verbindet (a) die **MoSCoW-Methode** für den Abgabeumfang mit (b) der **100-Dollar-Methode** aus den drei Interviews. Die 100-Dollar-Werte geben Nutzerpräferenzen wieder; sie sind **keine Pflicht-/Kann-Entscheidung**. Ein geringer Wert kann trotzdem eine notwendige Teilfunktion betreffen.

- **MUSS (Must):** Ohne diese Anforderung ist das für Version 1 zugesagte Liga-MVP nicht vollständig oder nicht korrekt.
- **SOLL (Should):** Wichtige zusätzliche Verbesserung, falls die verpflichtenden Funktionen sicher sind.
- **KANN (Could):** Nice-to-have, nur mit verbleibender Zeit.
- **NICHT IN v1.0 (Won’t this time):** Bewusst ausgeschlossen; eventuell nach der Abgabe neu entscheiden.

**Leitentscheidung (18.11.2026):** Eine kleine, funktionierende, getestete Liga-App ist wichtiger als ein großer Funktionsumfang. 4–8 Teams, genau eine Jeder-gegen-jeden-Runde, Ergebnisse, Bundesliga-artige Tabelle, lokale Speicherung. Kein verpflichtender K.-o.-Modus.

## 2. Interviewergebnisse: 100-Dollar-Methode

Drei Befragte haben jeweils **100 Dollar** auf dieselben sieben Funktionsbereiche verteilt. Die folgenden Zahlen sind aus **INT-01, INT-02 und INT-03, Frage F2**, übernommen; der Mittelwert wird pro Funktion aus drei Antworten berechnet.

| Rang | Funktionsbereich | INT-01 | INT-02 | INT-03 | Ø Dollar | Zuordnung |
|---:|---|---:|---:|---:|---:|---|
| 1 | Tabelle automatisch berechnen | 20 | 23 | 20 | 21,0 | REQ-10–REQ-13 |
| 2 | Spielplan automatisch erzeugen | 20 | 20 | 15 | 18,3 | REQ-05–REQ-07 |
| 3 | Turnier anlegen | 15 | 14 | 15 | 14,7 | REQ-01 |
| 4 | Daten bleiben nach dem Neuladen erhalten | 15 | 12 | 15 | 14,0 | REQ-14 |
| 5 | Mannschaften verwalten | 10 | 12 | 15 | 12,3 | REQ-02–REQ-04, REQ-15 |
| 6 | Ergebnisse eintragen und korrigieren | 10 | 14 | 10 | 11,3 | REQ-08–REQ-09 |
| 7 | Spielerinnen und Spieler je Mannschaft verwalten | 10 | 5 | 10 | 8,3 | Nicht im MVP |
| | **Summe** | **100** | **100** | **100** | **100,0** | |

**Auswertung:** Die automatische Tabellenberechnung liegt bei **21,0 Dollar** und der Spielplan bei **18,3 Dollar**. Die Spielerverwaltung erhält **8,3 Dollar**. Die gerundeten Einzelmittelwerte summieren sich rechnerisch zu 99,9 statt 100,0; die ungerundeten Werte ergeben genau 100. Es handelt sich um drei Interviews, **nicht** um eine repräsentative Studie.

**Wichtige Interpretation:** Ergebniseingabe (Ø 11,3) bleibt **MUSS**, weil ohne erfasste Ergebnisse weder Punkte noch Tabelle korrekt entstehen können. Spielerlisten (Ø 8,3) bleiben außerhalb des MVP: Dafür besteht im kleinen Hobbyturnier kein notwendiger Kernnutzen.

## 3. MoSCoW für funktionale Anforderungen

### 3.1 MUSS (Must) – 17 funktionale REQ des Liga-MVP

Die bestehende Datei `05_anforderungen.md` kennzeichnet **REQ-01 bis REQ-17 als MUSS**. Wir übernehmen diese Einstufung, statt stillschweigend einzelne Anforderungen herabzustufen.

| ID | Anforderung | Priorität | Begründung | Quelle / Bezug |
|---|---|---|---|---|
| REQ-01 | Turnier mit Namen anlegen | **MUSS** | Ohne Turnier kann kein Liga-Ablauf beginnen. | US-01; Projektkonzept |
| REQ-02 | Mannschaften hinzufügen | **MUSS** | Teams bilden die Grundlage des Spielplans; Namen müssen erfasst werden. | US-02; INT-02 B1 |
| REQ-03 | Mannschaften umbenennen | **MUSS** | Fehler bei Teamnamen vor dem Spielplan korrigieren können. | US-02; INT-01/02 D7 |
| REQ-04 | Mannschaften entfernen | **MUSS** | Falsche Anmeldungen vor dem Spielplan korrigieren können. | US-02; INT-01/02 D7 |
| REQ-05 | 4–8 Teams prüfen | **MUSS** | Sichere Grenze für MVP, damit die Spielplanberechnung eindeutig bleibt. | Entscheidung 18.11.; INT-01–03 D1 |
| REQ-06 | Jeder-gegen-jeden-Spielplan erzeugen | **MUSS** | Zentrale Entlastung der Turnierleitung; zweithöchste Interviewpriorität. | US-03; INT-02 C3; F2 |
| REQ-07 | Spielplan anzeigen | **MUSS** | Begegnungen müssen für Organisation und Ergebniseingabe sichtbar sein. | US-08; INT-01/03 B4 |
| REQ-08 | Endstände gültig erfassen | **MUSS** | Ohne Ergebnisse gibt es keine korrekte Tabelle, auch bei geringerem Dollarwert. | US-04; INT-01/02 C2 |
| REQ-09 | Ergebnisse korrigieren | **MUSS** | Falsche Eingaben dürfen die Ligatabelle nicht dauerhaft verfälschen. | US-05; INT-02 D6 |
| REQ-10 | Punkte (3/1/0) berechnen | **MUSS** | Kernregel des Liga-Modus; von allen drei Befragten genannt. | US-06; alle D4 |
| REQ-11 | Spiele, Tore und TD berechnen | **MUSS** | Bundesliga-artige Tabelle benötigt vollständige Kennzahlen. | US-06; INT-02 C2 |
| REQ-12 | Sortierung + geteilter Rang | **MUSS** | Klare, beschlossene Rangfolgeregel verhindert unklare Sieger. | US-07; Entscheidung 18.11. |
| REQ-13 | Aktuelle Ligatabelle anzeigen | **MUSS** | Wichtigstes Ergebnis der App; höchste Interviewpriorität. | US-06–08; alle F2 |
| REQ-14 | Turnierdaten lokal behalten | **MUSS** | Keine erneute Eingabe nach Neuladen; Voraussetzung für praktische Nutzung. | US-09; Projektvision |
| REQ-15 | Teamänderungen nach Spielplan sperren | **MUSS** | Verhindert inkonsistente Begegnungen und reduziert Komplexität. | Entscheidung 18.11.; REQ-02–04 |
| REQ-16 | Anzeigen ohne Benutzerkonto | **MUSS** | Ermöglicht unkomplizierte Nutzung auf einem Gerät ohne Server. | US-08; Projektvision |
| REQ-17 | Offline-Nutzung nach lokalem Start | **MUSS (Korrekturentwurf)** | Kernfunktionen sollen ohne Netzverbindung vor Ort nutzbar bleiben. | US-09/AK-09-04 (in aktualisierter `04_user-stories.md`); frühere NFR-04 |

### 3.2 SOLL (Should) / KANN (Could) – derzeit keine zusätzlich freigegebene REQ-ID

Aktuell ist **keine zusätzliche funktionale Anforderung mit einer eigenen REQ-ID als SOLL oder KANN beschlossen**. Das ist kein Fehler: MoSCoW verlangt keine Mindestanzahl pro Kategorie. Verbesserungen an optischer Darstellung oder Geräteanpassung können erst nach Erfüllung aller MUSS-Anforderungen als separate Änderungswünsche geprüft werden; sie werden hier **nicht** zu neuen versprochenen Funktionen.

### 3.3 NICHT IN v1.0 (Won’t this time)

| Erweiterung | Entscheidung | Begründung |
|---|---|---|
| EXT-01 – K.-o.-Turnierbaum | **NICHT IN v1.0** | Zusätzlicher Modus, neue Ablauf- und Testlogik; zuerst das Liga-MVP fertigstellen. |
| EXT-02 – Hin-/Rückrunde, faire Pausenplanung | **NICHT IN v1.0** | Mehr Spielplanregeln; einfaches Jeder-gegen-jeden deckt den Kernbedarf ab. |
| EXT-03 – Spielerlisten, Torschützen, Karten | **NICHT IN v1.0** | Niedrigster Interviewmittelwert; personenbezogene Daten und zusätzliche Oberfläche. |
| Öffentliche Online-Live-Tabelle, Konten, Cloud-Synchronisation | **NICHT IN v1.0** | Widerspricht dem lokal begrenzten Einzelplatz-MVP. |
| Live-Erfassung einzelner Tore während des Spiels | **NICHT IN v1.0** | Bisherige Anforderungen erlauben Endstände und spätere Korrektur. |

## 4. Qualitätsanforderungen und Randbedingungen – Korrektur nach Professorenfeedback

Für das Liga-MVP verbleiben **drei aktive, messbare Qualitätsanforderungen** (konkrete Messwerte vor v0.1 prüfen):

| ID | Qualitätsziel | Priorität | Begründung |
|---|---|---|---|
| NFR-01 | Portabilität: Chrome/Edge auf Windows, 1366 × 768 px | **MUSS (vorläufig)** | Nachvollziehbare unterstützte Mindestumgebung. |
| NFR-02 | Ergebnisänderung und Tabellenaktualisierung ≤ 2 s | **MUSS (vorläufig)** | Reaktionszeit ist ein überprüfbares Qualitätsmerkmal. |
| NFR-03 | Endstand nach ≤ 5 Min. Einweisung in ≤ 60 s erfassbar | **MUSS (vorläufig)** | Bedienbarkeit ist ein überprüfbares Qualitätsmerkmal. |

Alte **NFR-04 bis NFR-07** waren überwiegend funktionales Verhalten bzw. technische Rahmenbedingungen. Sie wurden in `07_nichtfunktional.md` sauber auf bestehende `REQ-` oder `RB-` umverteilt. Besonders: **RB-04 (Teamsperre) entspricht REQ-15** und bleibt nicht als eigene Randbedingung stehen. Die Umstellung beruht auf dem Feedback des Professors vom 20.11.2026 sowie fachlicher Präzisierung; keine Umsetzungs- oder Testergebnisse werden vorweggenommen.

## 5. Abhängigkeiten und Umsetzungsreihenfolge (Vorschlag)

1. **Grundlage:** REQ-01–REQ-05 (Turnier + Teams), REQ-15 (Sperre).
2. **Liga-Spielplan:** REQ-06–REQ-07 (Paarungen erzeugen und anzeigen).
3. **Ergebnisse:** REQ-08–REQ-09 (gültige Endstände, Korrektur).
4. **Berechnung und Anzeige:** REQ-10–REQ-13 (Punkte, Tore, Reihenfolge, sichtbare Tabelle).
5. **Zuverlässigkeit:** REQ-14, REQ-16 und REQ-17 (lokaler Datenerhalt, Anzeige ohne Konto, Offline-Nutzung).
6. **Fortlaufend:** NFR-01–NFR-03 überprüfen und Kernlogik mit Unit-Tests absichern.

**Hinweis:** Diese Reihenfolge ist ein Arbeitsvorschlag für Claude, keine Änderung der MUSS-Prioritäten. In der tatsächlichen Umsetzung müssen Abhängigkeiten, Tests und Architektur gemeinsam betrachtet werden.

## 6. Prüfung vor Freigabe v0.1

- [ ] REQ-01 bis REQ-17 auf Konsistenz mit `04_user-stories.md`, `06_use-cases.md`, `03_ziele.md` und dem Glossar überprüfen.
- [ ] Ältere Dokumente mit den Entscheidungen vom 18.11.2026 abgleichen: 4–8 Teams, Einfachrunde, Teamsperre und geteilter Rang.
- [ ] NFR-Messwerte, Browser und Technologieauswahl mit dem Projektverfasser bzw. Prof. Petersen klären; gegebenenfalls NFR anpassen.
- [ ] Änderungsanforderung des Professors vom 13.11.2026 gesondert beschaffen und als Change Request behandeln.
- [ ] Danach Requirements-Review, Traceability und `v0.1` durchführen; bis dahin **Entwurf**, keine abgeschlossene Abnahme.

## 7. Quellen

- [Funktionale Anforderungen](05_anforderungen.md) – REQ-01 bis REQ-17 und bestätigte MVP-Regeln.
- [Nichtfunktionale Anforderungen](07_nichtfunktional.md) – NFR-01 bis NFR-03, RB-01 bis RB-03 und RB-05.
- [User Stories](04_user-stories.md), [Produktvision](01_vision.md) und [Zielbaum](03_ziele.md).
- [Interview INT-01](erhebung/interview-01.md), [INT-02](erhebung/interview-02.md), [INT-03](erhebung/interview-03.md), jeweils F2.
- [Interview-Gesamtauswertung](erhebung/interview-gesamtauswertung-fuer-claude.md) – qualitative Auswertung; hier werden die Originalwerte wiedergegeben.
- Offizielle Projektaufgabe Software Engineering WS 2026/27, Abschnitt Requirements Engineering (Priorisierung mit Begründung).

**Transparenz zur KI-Nutzung:** Die Auswertung und die MoSCoW-Begründungen wurden mit ChatGPT aus vorhandenen Projektdateien vorbereitet. Die Befragten haben ausschließlich die F2-Beträge vergeben; MoSCoW-Klassen und MVP-Entscheidungen stammen aus der Projektarbeit und müssen im Requirements-Review überprüft werden.
