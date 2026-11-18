# Systemvergleich – MatchDay (Phase 1)

**Projekt:** MatchDay – Anforderungserhebung (LZ1)  
**Stand der Recherche:** 18.11.2026  
**Ablage:** `docs/requirements/erhebung/systemvergleich.md`  
**Methode:** Dokumenten- und Funktionsvergleich anhand öffentlich zugänglicher Herstellerinformationen; ergänzt durch die drei anonymisierten MatchDay-Interviews. **Keine eigene Registrierung, kein vollständiger Produkttest und keine Leistungsmessung durchgeführt.** Aussagen zu den beiden Diensten sind daher Anbieterangaben und keine unabhängig nachgewiesenen Testergebnisse.

## 1. Ziel und Auswahl der Vergleichslösungen

Für das lokale Hobby-Fußballturnier-Projekt MatchDay werden **Tournify**, **meinSpielplan.de** und eine **manuelle Tabelle (Papier oder einfache Excel-Liste ohne hinterlegte Berechnungsformeln)** untersucht. Alle drei werden nach denselben Kriterien betrachtet. Der Vergleich soll mögliche Anforderungen für MatchDay begründen; er soll keinen Sieger im Markt ermitteln.

Das manuelle Szenario orientiert sich an den Interviews: Ergebnisse wurden bei Hobbyturnieren auf Papier bzw. in einer Handy-Notiz-App festgehalten (INT-01 B2, INT-02 B2); die Tabelle wurde teilweise erst am Schluss zusammengerechnet (INT-01 B4/C3). Die manuelle Excel-Liste in dieser Gegenüberstellung ist **bewusst ohne automatisierte Formeln** definiert; ein professionell vorbereitetes Excel-Arbeitsblatt könnte diese Aufgaben teilweise automatisieren.

## 2. Kriterienbasierter Vergleich

| Kriterium | Tournify | meinSpielplan.de | Manuelle Tabelle (Papier/einfache Excel-Liste) |
|---|---|---|---|
| Mannschaften erfassen | Teams/Teilnehmer verwalten [T1] | Teams zu Plänen hinzufügen und ändern [M1, M2] | Namen von Hand eintragen |
| Spielplan erzeugen | Automatische Planung; manuelle Anpassung möglich [T1] | Liga-, Gruppen- und K.-o.-Pläne; Paarungen automatisch [M1] | Begegnungen selbst zusammenstellen |
| Ergebnisse eingeben/korrigieren | Eingabe durch Organisator bzw. berechtigte Personen [T1] | Ergebnisse eingeben; Admin kann nachträglich korrigieren [M2] | Werte durchstreichen/überschreiben oder Zellen ändern |
| Tabelle und Rangfolge | Automatische Aktualisierung der Tabelle [T1] | Liga-Tabelle aus Ergebnissen automatisch berechnet und sortiert [M1] | Punkte/Tore/Tordifferenz selbst berechnen, falls keine Formeln existieren |
| Unterschiedliche Turniermodi | Gruppenphase und K.-o.-Runden möglich [T1] | Liga, K.-o.-Turnier, Gruppenphase möglich [M1] | Prinzipiell frei gestaltbar, aber zusätzliche Planung per Hand |
| Ergebnisse für Teilnehmende anzeigen | Eigene Turnierwebsite mit Spielplan, Resultaten und Tabellen [T1] | Plan per Link/Widget teilbar [M1] | Papier aushängen oder Datei/Screenshot weitergeben |
| Geräte und Internet | Web-Bedienung auf PC, Tablet und Handy; **Internet erforderlich** [T2] | Online-Plattform und geteilte Web-Ansichten [M1]; Offline-Betrieb nicht belegt | Papier ohne Strom/Netz; lokal gespeicherte Excel-Datei ggf. offline nutzbar |
| Einrichtung / Aufwand | Viele Organisationsoptionen laut Anbieter; tatsächliche Bedienzeit nicht gemessen [T1] | Registrierung und Plan-Konfiguration notwendig [M1]; tatsächliche Bedienzeit nicht gemessen | Schneller Einstieg für ganz kleine Turniere, aber wiederkehrender Rechen- und Pflegeaufwand (Interviews) |
| Kosten / Zugang | Kostenfreies Einstiegsangebot bis 8 Teams; weitere Angebote kostenpflichtig [T3] | Leistungsumfang abhängig vom jeweiligen Paket [M2] | Papier meist geringe Materialkosten; Excel ggf. vorhandene Lizenz nötig |

**Wichtig:** Die Begriffe „einfach“ und „schnell“ werden für die Online-Plattformen **nicht als Messergebnisse** behauptet. Preise, Tarifgrenzen, Datenschutz und Verfügbarkeit können sich ändern; bei späteren Entscheidungen müssen sie erneut geprüft werden.

## 3. Interviewbefunde als Vergleichsmaßstab

- **INT-01:** Ergebnisse auf Papier, später ausgerechnete Tabelle, zeitweise unklare Spielstände; Wunsch nach rascher Erfassung und sichtbarer Tabelle (B2–B4, C1–C3, E4–E5).
- **INT-02:** Papier oder Handy-Notizen; Schwierigkeiten bei Punktgleichheit, Ergebnisfesthaltung und gerechter Spielplanung mit fünf Teams (B2, C2–C3, D5).
- **INT-03:** Erfahrung mit einer Online-Plattform im Vereinskontext; Spielplan und Ergebnisse werden digital angezeigt, gleichzeitig entstehen Arbeit und potenzielle Eingabefehler (B2–B4, C2–C3).
- **Gemeinsame Priorität:** Die drei Befragten vergaben im Mittel **21,0 von 100 Punkten** an automatische Tabellenberechnung und **18,3 von 100 Punkten** an automatische Spielplanerstellung (INT-01 bis INT-03, F2). Das ist eine qualitative Stichprobe von drei Personen, keine repräsentative Marktstudie.

## 4. Folgerungen für MatchDay (Vorschläge, noch keine freigegebenen Anforderungen)

| Kandidat | Begründung/Quelle | Einordnung |
|---|---|---|
| **SV-K1:** Für einen kleinen Liga-Wettbewerb einen Spielplan automatisch erzeugen. | Beide Online-Tools können dies; INT-02 C3 und Priorisierung F2 | Hohe Priorität; für MVP geeignet |
| **SV-K2:** Ergebnisse pro Begegnung eingeben und bei Fehlern korrigieren. | Plattformvergleich; INT-01 C1/C2, INT-02 C2/D6 | Für MVP geeignet |
| **SV-K3:** Tabellenwerte (Spiele, Punkte, Tore, Gegentore, Tordifferenz) nach einer Ergebnisänderung automatisch neu berechnen. | Online-Tools; INT-01 B4/C3, INT-02 C2; F2 aller Interviews | Hohe Priorität; für MVP geeignet |
| **SV-K4:** Bei Punktgleichheit eine vorab definierte, nachvollziehbare Sortierregel verwenden. | INT-01 D5, INT-02 D5, INT-03 D5 zeigen unterschiedliche Praktiken | **Regel noch zu entscheiden** |
| **SV-K5:** Ergebnisse und Tabelle verständlich auf einem Gerät anzeigen. | Tournify-/meinSpielplan-Präsentation; INT-01 B4/E2, INT-02 E2, INT-03 E2 | Für MVP geeignet |
| **SV-K6:** Lokal gespeicherte Turnierdaten nach dem Neuladen wiederherstellen. | MatchDay-Projektkonzept NFR-02; Unabhängigkeit von Onlinediensten als Projektziel | Technische Umsetzung in späterer Architektur klären |

**Bewusst zunächst außerhalb des MVP:** öffentliche Live-Webseite, Konto-/Rollenverwaltung, Online-Anmeldung, Spielerstatistiken, Sponsorverwaltung und kombinierte Gruppen-/K.-o.-Formate. Diese Funktionen sind bei existierenden Plattformen teilweise verfügbar, aber für die kleine lokale MatchDay-Demo nicht notwendig. Wünsche aus Interviews werden dokumentiert und können später erneut priorisiert werden.

## 5. Offene Fragen / Grenzen

1. **Mannschaftszahl:** Die Interviewten nennen verschiedene Obergrenzen (10, 20, 32); eine sinnvolle, testbare Obergrenze für Version 1 festlegen (INT-01/02/03 D1).
2. **Spielmodus:** Das bisherige MatchDay-MVP plant eine einfache Liga „jeder gegen jeden einmal“. Hin-/Rückrunde oder K.-o.-Modus waren Interviewwünsche, aber nicht automatisch Pflicht (Konzept REQ-03; Interviews D3).
3. **Gleichstände:** Reihenfolge der Kriterien (Punkte, Tordifferenz, erzielte Tore und letzter Gleichstand) eindeutig definieren (D5).
4. **Offline-Nutzung:** Die spätere technische Entscheidung muss mit der Formulierung „lokal nutzbar“ vereinbar sein. Nicht aus dem Vergleich ableiten, dass jede Web-App automatisch offline funktioniert.
5. **Bedeutung der Anbieterinformationen:** Die dokumentierten Funktionen wurden auf offiziellen Seiten recherchiert, **nicht selbst in Testturnieren ausprobiert**.

## 6. Quellen (Abruf 18.11.2026)

**Herstellerinformationen**

- **[T1]** Tournify Help Center: *Erste Schritte mit Tournify*. https://help.tournifyapp.com/de/articles/15069302-erste-schritte-mit-tournify
- **[T2]** Tournify Help Center: *FAQ – Sonstiges* (Internet und Geräte). https://help.tournifyapp.com/de/articles/9256739-faq-sonstiges
- **[T3]** Tournify: *Pricing*. https://tournifyapp.com/en/pricing
- **[M1]** meinSpielplan.de: *Hilfe / FAQ* (Liga, Turnier, Gruppenphase). https://www.meinspielplan.de/help.html
- **[M2]** meinSpielplan.de: *Preise und Funktionen*. https://www.meinspielplan.de/preise

**Projektdokumente**

- `interview-01.md` (INT-01), `interview-02.md` (INT-02), `interview-03.md` (INT-03), jeweils unter `docs/requirements/erhebung/`.
- `MatchDay_Projektkonzept_Software_Engineering(1).docx` (Entwurf), Anforderungen REQ-01 bis REQ-05, NFR-01 bis NFR-02.

**Hinweis zur Eigenleistung und KI:** Der Vergleich wurde mit ChatGPT als Recherche- und Formulierungshilfe vorbereitet. Die Quellen und Schlussfolgerungen müssen vor der endgültigen Übernahme vom Projektverfasser geprüft und in `docs/ki-nutzung.md` dokumentiert werden.
