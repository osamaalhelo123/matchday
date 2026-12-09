# Requirements-Review v0.1 – MatchDay

**Prüfdatum:** 28.11.2026  
**Prüfgegenstand:** Die zuletzt in dieser Arbeitssitzung vorliegenden lokalen Fassungen der Anforderungen und Begleitdokumente.  
**Prüfstatus:** **Review durchgeführt – Freigabe mit offenen Punkten, noch nicht als bestanden markieren**. Die aktuellen GitHub-Dateiinhalte wurden nicht live aus dem privaten Repository gelesen.  
**Verantwortung:** Fachliche Entscheidung und Freigabe durch den Projektverfasser; ChatGPT unterstützte beim Dokumentenabgleich.

## 1. Umfang und Prüfkriterien

Prüfung der vorliegenden Fassungen von `01_vision.md`, `02_stakeholder.md`, `03_ziele.md`, `04_user-stories.md`, `05_anforderungen.md`, `07_nichtfunktional.md`, `06_use-cases.md`, `09_priorisierung.md`, `10_konflikte.md`, `docs/02_change-request.md` und `docs/requirements/README.md` anhand der Projektaufgabe und des Professorenfeedbacks vom 20.11.2026.

Verwendete Kriterien: (1) Vollständigkeit des Liga-MVP, (2) eindeutige REQ-/NFR-/UC-/AK-IDs, (3) Konsistenz der Regeln, (4) Trennung funktional / qualitativ / Randbedingung, (5) klare Prioritäten und dokumentierte Entscheidungen, (6) verlinkbare Quellen, (7) testbare Aussagen, (8) keine unbewiesenen Test- und Implementierungsbehauptungen.

## 2. Bestätigte fachliche Entscheidungen

| ID | Verbindlicher Projektumfang | Wichtige Nachweise |
|---|---|---|
| E-01 | 4–8 Mannschaften | REQ-05; UC-03/UC-11; Ziel Z1.1 |
| E-02 | Genau eine Jeder-gegen-jeden-Runde | REQ-06; UC-03; Ziel Z2.1 |
| E-03 | Ergebnisse erfassen und korrigieren | REQ-08/09; UC-04/05 |
| E-04 | Tabelle: 3/1/0, SP/S/U/N/T/GT/TD/PKT | REQ-10/11/13; UC-06/09 |
| E-05 | Rang: Punkte → Tordifferenz → Tore; bei voller Gleichheit gleicher Platz | REQ-12; Ziel Z3.2 |
| E-06 | Mannschaften nach Spielplanerstellung nicht änderbar | REQ-15; UC-02 |
| E-07 | Lokale Nutzung; keine Benutzerkonten, keine Mehrgeräte-Synchronisierung | REQ-14/16/17; RB-01/05 |
| E-08 | K.-o.-Modus, Spielerstatistik, Rückrunde **nicht** verpflichtend | `01_vision.md`, `09_priorisierung.md`, `10_konflikte.md` |

## 3. Feststellungen und erforderliche Korrekturen

| Befund | Bewertung | Feststellung | Korrektur / Status |
|---|---|---|---|
| **R-01** | **Wichtig** | Die ältere `04_user-stories.md` führte OFF-01/03/04 noch als offen und enthielt noch nicht `AK-09-04` zur Offline-Nutzung. US-08 war für passive Zuschauende formuliert. | Aktualisierte `04_user-stories.md` vorbereitet; **auf GitHub ersetzen und Preview prüfen**. Die drei Interviews selbst bleiben unverändert. |
| **R-02** | **Wichtig** | Die frühere `09_priorisierung.md` listete NFR-04 bis NFR-07 und RB-04 noch als aktive Qualitäts-/Randbedingungen und nur 16 REQs. | Aktualisierte `09_priorisierung.md` enthält REQ-01 bis 17, aktive NFR-01 bis 03 und den Verweis auf REQ-15; **auf GitHub ersetzen**. Die 100-Dollar-Werte bleiben unverändert. |
| **R-03** | **Klein** | In der vorliegenden `05_anforderungen.md` führte der Systemvergleich-Link nach `docs/requirements/erhebung/`, während er laut GitHub-Screenshot und Requirements-README im Repository-Hauptordner `systemvergleich.md` liegt. | Im beigefügten `05_anforderungen.md` zu `../../systemvergleich.md` korrigiert; **auf GitHub übernehmen** oder alternativ Repository-Ablage konsistent vereinheitlichen. |
| **R-04** | **Offen** | `NFR-01` bis `NFR-03` enthalten geplante, messbare Testziele (Chrome/Edge; 2 s; 60 s), aber noch keine tatsächlichen Messungen. | Ziele im Review fachlich bestätigen; spätere Prüfungen unter `tests/` und `docs/testing/` dokumentieren. |
| **R-05** | **Offen** | Ein konkreter Änderungsauftrag laut Projektaufgabe für den 13.11.2026 ist nicht aus den bereitgestellten Unterlagen rekonstruierbar. `CR-01` dokumentiert echte Projektentscheidungen, ersetzt aber möglicherweise nicht die explizite Pflichtänderung. | Separaten Auftrag klären; `docs/02_change-request.md` und später Traceability ggf. um einen weiteren CR erweitern. |
| **R-06** | **Offen** | GitHub-Dateien, relative Links und Rendering des UML-Bilds sind anhand der zuletzt bereitgestellten Screenshots plausibel, aber nicht vollständig live geprüft. | Uploads, Dateinamen, Diagrammanzeige und die Links auf GitHub persönlich kontrollieren. |
| **R-07** | **Geplant** | Code und Testfälle bestehen noch nicht in überprüfter Implementierung; die Traceability kann derzeit nur fachlich zugeordnet werden. | Traceability mit Entwurfs-/Code-/Test-Status **geplant** anlegen und später ergänzen. |

## 4. Konsistenzprüfung: Ergebnis

- **Fachlicher Kernumfang:** konsistent in den neueren Anforderungen, Zielbaum- und Use-Case-Fassungen.
- **Funktional/Nichtfunktional:** in den korrigierten Dateien sauber getrennt (`REQ-01` bis `REQ-17`, `NFR-01` bis `NFR-03`; `RB-04` nicht mehr aktiv).
- **Interviewauswertung:** unverändert; frühere Abweichungen und Mittelwerte bleiben bestehen.
- **IDs/Quellen:** weitgehend nachvollziehbar; konkrete Altverweise R-01 bis R-03 müssen auf GitHub korrigiert werden.
- **Tests:** Akzeptanzbeispiele vorhanden, aber noch nicht ausgeführt. Es wird **kein bestandenes Testergebnis** behauptet.

## 5. Abnahmecheckliste vor Tag v0.1

- [ ] Korrigierte `04_user-stories.md` hochgeladen und AK-09-04 kontrolliert.
- [ ] Korrigierte `09_priorisierung.md` hochgeladen; Interviewmittelwerte unverändert.
- [ ] Verweis in `05_anforderungen.md` auf den Systemvergleich korrigiert.
- [ ] Stichprobe GitHub: `use-case-diagramm.png` sichtbar; Links und Dateipfade geprüft.
- [ ] `docs/03_traceability.md` als Ausgangsversion eingetragen.
- [ ] Messbare NFR-Testziele als Projektentscheidung bestätigt.
- [ ] Offenheit zur Änderung vom 13.11.2026 dokumentiert bzw. Auftrag beschafft.
- [ ] Projektverfasser hat die Änderungen selbst gelesen, nachvollzogen und freigegeben.

**Gesamtentscheidung:** **Noch keine endgültige v0.1-Freigabe.** Nach Schließen der relevanten Punkte erneut kontrollieren, dann CHANGELOG aktualisieren und erst anschließend Git-Tag `v0.1` setzen. Es darf kein Meilenstein rückwirkend als abgeschlossen dargestellt werden.

## 6. Quellen

- Interne MatchDay-Requirements im Repository und lokale Entwurfsstände vom 18.–28.11.2026.
- Offizielle Projektaufgabe von Prof. Kai Petersen, *Individuelles Softwareprojekt – vom Anforderungsdokument zum Release*, WS 2026/27, S. 1–5.
- Professorengespräch vom 20.11.2026: fachliche Trennung von Funktions- und Qualitätsanforderungen, Zielorientierung und UML-Verknüpfungen.
