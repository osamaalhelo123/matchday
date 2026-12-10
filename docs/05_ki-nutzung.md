# KI-Nutzung – MatchDay

## 1. Allgemeine Informationen

**Projekt:** MatchDay – Software Engineering

**Hochschule:** Hochschule Flensburg

**Semester:** Wintersemester 2026/27

**Verwendete KI-Werkzeuge:**
- Claude Pro (Anthropic)
- ChatGPT (OpenAI)

**Zweck:** Unterstützung bei Projektplanung, Dokumentation, Programmierung, Fehlersuche und Tests.

Alle KI-generierten Ergebnisse werden vor der Übernahme in das Projekt eigenständig überprüft.

## 2. Bisherige KI-Nutzung

### 16.11.2026 – Projektplanung und GitHub-Einrichtung

**Verwendete Werkzeuge:** Claude Pro und ChatGPT

**Prompts (sinngemäß):**
- Claude: „Analysiere die Projektanforderungen und erstelle einen schrittweisen Entwicklungsplan für die Turnier-App MatchDay.“
- ChatGPT: „Erkläre mir Schritt für Schritt, wie ich GitHub für mein Software-Engineering-Projekt einrichte.“
- ChatGPT: „Bereite die GitHub-Issues für den MatchDay-Projektfahrplan vor.“

**KI-Unterstützung:**
- Erstellung und Strukturierung des Entwicklungsfahrplans.
- Erklärung der Repository- und Ordnerstruktur.
- Vorschläge für GitHub-Labels und Projektphasen.
- Formulierung von Aufgabenbeschreibungen und Issue-Checklisten.
- Unterstützung bei Fragen zur GitHub-Bedienung.

**Eigene Durchführung und Kontrolle:**
- GitHub-Repository eigenständig erstellt.
- README.md, CHANGELOG.md und Ordnerstruktur angelegt.
- GitHub-Projects-Board eingerichtet und angepasst.
- Labels selbst angelegt.
- 46 GitHub-Issues erstellt und ihre Zuordnung kontrolliert.
- Anweisungen mit dem Projektfahrplan abgeglichen.

**Ergebnis:** Projektorganisation und GitHub-Grundstruktur vorbereitet.

## 3. Aufbau der weiteren Einträge

Die folgenden Einträge sind chronologisch: Phase 1 (ab 17.11.2026), Nachträge zu Phase 2 und 3, danach Tabellen für Phase 4 bis 7. Eine Zusammenfassung mit der Erklärung zur Verantwortung steht am Ende in §5. (Die frühere leere Vorlage für neue Einträge wurde am 09.12.2026 durch diesen Hinweis ersetzt.)

## 4. Grundsätze

- KI-Ergebnisse werden nicht ungeprüft übernommen.
- Anforderungen des Professors haben Vorrang.
- KI-generierter Code wird nachvollzogen und getestet.
- Eigene Anpassungen und wichtige Entscheidungen werden dokumentiert.
- Die KI-Nutzung wird während der Projektentwicklung fortlaufend ergänzt.

### 17.11.2026 – Interviewauswertung MatchDay
KI-Werkzeug Claude: Erstellung des Interviewleitfadens und der Protokollvorlage für die Anforderungserhebung (bereits gesondert zu dokumentieren, falls noch nicht geschehen).

KI-Werkzeug ChatGPT: Sprachliche Verdichtung der drei vom Projektverfasser ausgefüllten Interviewprotokolle; strukturierte Aufbereitung der Antworten A–F; Ableitung von Use-Case-, Problem-, Verbesserungs- und Anforderungskandidaten mit Frageverweisen; Zusammenfassung der 100-Dollar-Priorisierungen sowie offener Konflikte. Erstellung von anonymisierten Word- und Markdown-Auswertungsfassungen.

Prompts sinngemäß: „Prüfe die drei Interviewprotokolle, fasse meine wortgetreuen Notizen verständlich zusammen und ergänze die fachliche Auswertung, ohne neue Antworten zu erfinden.“

Eigenanteil: Drei persönliche Interviews (INT-01 bis INT-03) am 17.11.2026 durchgeführt und Antworten eigenständig protokolliert; anonymisierte Ablage erlaubt; Tonaufnahmen nicht verwendet; Member Checking nach eigener Angabe abgeschlossen. Vor Übernahme der KI-Auswertung: Kurzfassungen und Anforderungskandidaten gegen die Mitschriften prüfen und gegebenenfalls korrigieren. Nach erfolgter Prüfung dokumentieren, was verändert und tatsächlich ins Repository übernommen wurde.

Status: KI-Auswertung ist Entwurf; endgültige REQ-/NFR-/RB-IDs und MVP-Entscheidungen erfolgen in der anschließenden Anforderungsanalyse.

### 18.11.2026 – Phase 1: Systemvergleich, Produktvision, Zielbaum, User Stories, Anforderungen und Use Cases
Projekt: MatchDay – Software Engineering (Hochschule Flensburg, WS 2026/27)

Verwendetes KI-Werkzeug in dieser Sitzung: ChatGPT (OpenAI). Claude Pro: Kein neuer Code und keine direkte Bearbeitung in dieser dokumentierten Sitzung; der zuvor von Claude erstellte Projektfahrplan und Interviewleitfaden dienten weiterhin als Ausgangspunkt.

Prompts (sinngemäß):
- „Vergleiche zwei bestehende Turnierlösungen und eine manuelle Tabelle anhand einheitlicher Kriterien und erstelle eine Markdown-Datei für GitHub.“
- „Leite aus dem MatchDay-Konzept und den drei Interviews eine kurze Produktvision, einen Zielbaum sowie Epics und User Stories mit Akzeptanzkriterien ab.“
- „Formuliere detaillierte, prüfbare funktionale Anforderungen mit REQ-IDs und Quellenverweisen. Der Liga-Modus soll Vorrang vor dem K.-o.-Modus haben.“
- „Erstelle ein Use-Case-Diagramm und Beschreibungen zentraler Anwendungsfälle nach den Vorlesungsvorgaben.“
- „Erkläre Fachbegriffe und zeige jeweils, wo die Dokumente auf GitHub abgelegt werden.“
## KI-Unterstützung / Ergebnisse:
1. Systemvergleich von Tournify, meinSpielplan.de und einer manuellen Papier-/Tabellenlösung; Recherche anhand veröffentlichter Produktinformationen, ohne vollständigen praktischen Produkttest. Entwurf docs/requirements/erhebung/systemvergleich.md.
2. Kompakte Produktvision (docs/requirements/01_vision.md) und Ziele/Zielbaum mit UND-/ODER-/EXCLUDE-Bezügen (docs/requirements/03_ziele.md).
3. Fünf Epics und neun User Stories mit Akzeptanzkriterien (docs/requirements/04_user-stories.md).
4. Sechzehn funktionale Anforderungen mit REQ-IDs, Prüfbeispielen und Quellenbezügen (docs/requirements/05_anforderungen.md).
5. Sieben Use-Case-Beschreibungen mit Diagramm und REQ-Zuordnung (docs/requirements/06_use-cases.md); Diagramm als GitHub-kompatible, UML-orientierte Mermaid-Darstellung.
6. Jeweils eine bearbeitbare Word-Lesefassung zur inhaltlichen Kontrolle sowie Anleitung für GitHub-Ablage und Commits.
## Eigene Entscheidungen und Prüfungen des Projektverfassers:
- Priorität: eine kleine, funktionierende und getestete Liga-App statt vieler unfertiger Funktionen.
- MVP: Liga/Jeder-gegen-jeden, jede Paarung einmal, für 4 bis 8 Mannschaften; K.-o.-Baum ist nicht verpflichtend und nur eine mögliche spätere Erweiterung.
- Tabellenreihenfolge: Punkte → Tordifferenz → erzielte Tore. Bei vollständigem Gleichstand erhalten Teams denselben Tabellenplatz; kein automatisches Entscheidungsspiel.
- Nach Erstellung des Spielplans werden das Hinzufügen, Entfernen und Umbenennen von Mannschaften gesperrt.
- Lokale Webanwendung ohne Server, Benutzerkonten oder Live-Synchronisierung; Betrachtung des Turnierstands am Gerät der Turnierleitung.
- Der Projektverfasser hat die Grundrichtung, Produktvision und Funktionspriorisierung geprüft und die oben genannten fachlichen Entscheidungen bestätigt. Die endgültige Konsistenzprüfung aller Dokumente und die Kontrolle sämtlicher GitHub-Uploads stehen teilweise noch aus.
## Einschränkungen / offene Arbeiten: 
Nichtfunktionale Anforderungen, Glossar, MoSCoW-Priorisierung, Requirements-Review und Traceability-Matrix (v0.1) folgen. Ältere Entwürfe können noch offene Fragen zeigen, die am 18.11. bereits entschieden wurden; diese Texte im Review angleichen. Die Änderungsanforderung vom 13.11. ist noch ungeklärt und soll am 20.11. beim Professor erfragt werden. Heute wurde kein Programmcode erstellt oder getestet.

## Nachtrag zur KI-Nutzung – MatchDay (dokumentiert am 30.11.2026)

**Zeitraum der nachgetragenen Arbeiten:** nach den bereits dokumentierten Sitzungen vom 17./18.11. bis 30.11.2026.  
**Art des Eintrags:** Rückblickende Zusammenfassung nach Themen und nachweisbaren Meilensteinen. Die Tätigkeiten fanden **nicht an jedem Kalendertag** dieses Zeitraums statt. Wegen einer zeitweiligen Störung war die Projektarbeit unterbrochen. Unsichere Einzeldaten werden nicht nachträglich als genaue Arbeitstage ausgegeben. Die GitHub-Commits dokumentieren den tatsächlichen Zeitpunkt der jeweiligen Dateiänderung.

### 1. Ergänzung zum 18.11.2026 – Fachliche Anforderungen und eigene Entscheidungen

**KI-Werkzeug:** ChatGPT (OpenAI); der zuvor von Claude (Anthropic) erstellte Projektfahrplan und Interviewleitfaden dienten als Grundlage.

**Prompt sinngemäß:** „Leite aus meinen Interviews nachvollziehbare Anforderungen und Use Cases für MatchDay ab. Halte den Umfang klein und erkläre mir die Ergebnisse sowie die GitHub-Schritte.“

**KI-Beitrag:** Strukturierung und sprachliche Ausarbeitung der Produktvision, Ziele, User Stories, Anforderungen und Use Cases in Markdown; Vorbereitung von Lesefassungen und Upload-Anleitungen.

**Eigener Beitrag / fachliche Verantwortung:**
- Drei persönliche Interviews selbst organisiert, geführt und die Aussagen eigenständig protokolliert; die zusammengefassten Aussagen mit den Befragten abgeglichen (Member Checking). Keine Tonaufnahmen der Interviews verwendet.
- Die fachlichen Aussagen und Prioritäten mit eigenen Interviewnotizen verglichen. Die 100-Dollar-Auswertung und ihre Unterschiede später selbst durchgesehen; der Professor hat die Auswertung positiv bewertet.
- Den Schwerpunkt auf eine **kleine, funktionierende Liga-App** festgelegt: **4–8 Teams**, einmaliges Jeder-gegen-jeden, automatischer Spielplan, Ergebniserfassung und Ligatabelle; K.-o.-Modus nicht verpflichtend.
- Die Regeln selbst diskutiert und bestätigt: **3/1/0 Punkte**, Sortierung nach **Punkten → Tordifferenz → erzielten Toren**, identischer Rang bei vollständiger Gleichheit, keine Teamänderungen nach Erstellung des Spielplans.
- Den Verzicht auf Konten und Mehrgeräte-Synchronisation für das MVP mitgetragen und die lokale Nutzung als Projektgrenze akzeptiert.
- Die Dokumente auf Verständlichkeit und Übereinstimmung mit den eigenen Entscheidungen geprüft und anschließend eigenständig über GitHub eingepflegt.

**Abgrenzung:** Die Texte und Diagrammentwürfe wurden mit KI-Unterstützung erstellt. Die Interviews und fachlichen Entscheidungen sind eigene Beiträge. Dieser Abschnitt **ergänzt** den vorhandenen Eintrag vom 18.11.; er ersetzt ihn nicht.

### 2. Professorengespräch vom 20.11.2026 – Feedback später ausgewertet

**KI-Werkzeug:** ChatGPT (OpenAI), bei der späteren Nachbereitung des Gesprächs.

**Prompt sinngemäß:** „Werte die ungenaue Transkription meines Professorengesprächs aus. Trenne Hinweise zu MatchDay von Fragen zu anderen Projekten und markiere unsichere Stellen.“

**KI-Beitrag:** Zusammenfassung und fachliche Zuordnung der Professorenhinweise; Vorschläge zur Korrektur von Anforderungen, Use Cases und Zielbaum.

**Eigener Beitrag / fachliche Verantwortung:**
- Den Gesprächstermin mit Prof. Petersen persönlich wahrgenommen, den bisherigen Repository-Stand gezeigt und konkrete Rückfragen zu Anforderungen, Use Cases, Änderungsanforderungen und Programmiersprache gestellt.
- Das Gespräch mit Zustimmung des Professors aufgezeichnet; eine fehlerbehaftete Transkription für die spätere Nachbearbeitung bereitgestellt.
- Die Aussagen des Professors aus eigener Erinnerung ergänzt und wichtige Hinweise bestätigt: funktionale vs. nichtfunktionale Anforderungen, UML-Beziehungen und Zieldefinitionen.
- Die Empfehlung zur freien Sprachwahl eingeholt und die Umsetzung als **HTML/CSS/JavaScript-Webanwendung** bestätigt.
- Entschieden, **die Interviews und die 100-Dollar-Auswertung nicht erneut zu verändern**, weil sie fachlich stimmen und positiv bewertet wurden.

**Zeitliche Klarstellung:** Das Gespräch fand am 20.11. statt. Die KI-gestützte Auswertung und die Korrekturen erfolgten **erst danach**, nicht während des Gesprächs.

### 3. Nachbearbeitung des Professorenfeedbacks (nach dem 20.11., vor Abschluss der Architektur)

**KI-Werkzeug:** ChatGPT (OpenAI).

**Prompts sinngemäß:** „Korrigiere die Zuordnung funktionaler und nichtfunktionaler Anforderungen, ohne unsere fachlichen Regeln zu ändern.“ / „Verbessere das UML-Use-Case-Diagramm anhand der Folien und des Professorenfeedbacks.“ / „Überarbeite den Zielbaum: Ziele sollen Ergebnisse statt Funktionen beschreiben.“

**KI-Beitrag:** Formulierung korrigierter Fassungen von `docs/requirements/07_nichtfunktional.md`, `05_anforderungen.md`, `06_use-cases.md` und `03_ziele.md`; Erstellung eines UML-Diagrammentwurfs und von Dateien zum Kopieren.

**Eigener Beitrag / fachliche Verantwortung:**
- Die vom Professor angesprochenen Fehler benannt und erklärt, welche Stellen er als funktionale Anforderungen angesehen hat, einschließlich der früheren Randbedingung **RB-04**.
- Bestätigt, welche bestehenden MatchDay-Regeln erhalten bleiben müssen, und die neuen Fassungen inhaltlich kontrolliert.
- Beim GitHub-Upload selbständig bearbeitet: Datei geöffnet, alten Inhalt gezielt ersetzt, die **Markdown-Vorschau** überprüft und Formatierungsprobleme bei Tabellen erkannt und behoben.
- Das UML-Bild im passenden GitHub-Ordner abgelegt, damit es in `06_use-cases.md` angezeigt werden kann.
- Die überarbeiteten Dateien selbst gespeichert, Commits auf Deutsch formuliert und die Projektstruktur kontrolliert.

**Ergebnis:** Die Professorenkorrekturen sind dokumentiert; kein Programmcode und keine Tests entstanden in diesem Arbeitsschritt.

### 4. Abschluss der Anforderungsdokumentation / Versionsstand v0.1 (bis 30.11.2026)

**KI-Werkzeug:** ChatGPT (OpenAI).

**Prompts sinngemäß:** „Erstelle die noch fehlenden Phase-1-Dokumente und gib mir genaue GitHub-Pfade und deutsche Commit-Nachrichten.“ / „Prüfe die Querverweise und IDs, ohne die Interviewzahlen zu verändern.“

**KI-Beitrag:** Erstellung bzw. Überarbeitung von Glossar, MoSCoW-Priorisierung, Konflikt- und Entscheidungsdokumentation, `docs/requirements/README.md`, Change-Request/Impact-Analyse, Requirements-Review und Traceability-Matrix sowie eines CHANGELOG-Eintrags.

**Eigener Beitrag / fachliche Verantwortung:**
- Die erstellten Texte und die berechneten Interviewprioritäten selbst durchgesehen; die bisherigen Interviews unverändert gelassen.
- Die von der KI vorgeschlagenen Muss-Funktionen und die bewusste Abgrenzung von Zusatzfunktionen fachlich bestätigt.
- Die Beschreibung der eigenen Umfangsentscheidung als **CR-01** mit den tatsächlichen Projektentscheidungen abgeglichen; zwischen dieser Entscheidung und einem möglicherweise gesonderten Änderungsauftrag vom 13.11. unterschieden.
- Dateien selbst in die GitHub-Ordner eingeordnet, Dateinamen korrigiert, vorhandene Dokumente editiert und neue Dokumente hochgeladen; die Commit-Historie aufgebaut und kontrolliert.
- `CHANGELOG.md` aktualisiert und den Git-Tag **`v0.1`** als Versionsstand der Anforderungsphase gesetzt.

**Offene Frage:** Ob zusätzlich eine konkrete, am 13.11. ausgegebene Änderungsanforderung vorliegt, soll schriftlich mit Prof. Petersen geklärt werden. **CR-01 ist noch nicht durch Code und Tests umgesetzt.**

### 5. Architekturphase am 30.11.2026 – Entwurf und eigene Freigabe

**KI-Werkzeug:** ChatGPT (OpenAI).

**Prompt sinngemäß:** „Bereite die sechs Architekturaufgaben aus Claudes Fahrplan entlang der offiziellen Vorlesungsanforderungen vor. Halte MatchDay einfach und dokumentiere die Entscheidungen einschließlich ihrer Nachteile.“

**KI-Beitrag:** Entwürfe für `04_qualitaetsszenarien.md`, `01_architekturstil.md`, `02_komponenten.md`, Komponentendiagramm, `03_verteilung.md`, `05_adr-nfr-mapping.md` sowie drei Architecture Decision Records:
- **ADR-01:** Schichtenarchitektur / modularer Monolith.
- **ADR-02:** `localStorage` hinter einer Repository-Schnittstelle.
- **ADR-03:** HTML, CSS und JavaScript ohne verpflichtendes Framework.

**Eigener Beitrag / fachliche Verantwortung:**
- Die drei Architekturentscheidungen einzeln gelesen, Verständnisfragen zu ADRs gestellt und nach Erklärung **alle drei gleichzeitig als verbindliche Entscheidungen angenommen**.
- Sich bewusst für die Umsetzung als lokale Webanwendung entschieden und bestätigt, dass die sichtbare Gestaltung später gemeinsam abgestimmt werden soll.
- Sämtliche Architekturdateien selbst in GitHub hochgeladen und einen eigenen Ablagefehler erkannt: Dateien waren zunächst versehentlich unter `docs/architecture/adr/` gespeichert.
- Fünf Markdown-Dateien manuell eine Ebene nach oben verschoben und das PNG-Diagramm im richtigen Verzeichnis abgelegt; kontrolliert, dass **nur die drei ADR-Dateien** unter `docs/architecture/adr/` liegen.
- In den ADR-Dateien die Statusangaben von **„Vorgeschlagen“ zu „Angenommen“** vereinheitlicht und `01_architekturstil.md` entsprechend korrigiert.
- `docs/03_traceability.md` um die Verknüpfungen von Anforderungen zu ADRs ergänzt und die GitHub-Struktur kontrolliert.
- Den Systemvergleich in den korrekten Erhebungsordner verschoben und das versehentliche Leerzeichen im Dateinamen der Interview-Gesamtauswertung entfernt.

**Ergebnis und Grenze:** Die Architekturentscheidungen sind fachlich freigegeben und dokumentiert. **Das Komponentendiagramm soll nach Claudes Prüfung noch an die konkrete UML-Notation der Folien angepasst werden.** Die App ist noch nicht implementiert; Tests sind noch nicht ausgeführt.

### 6. Repository-Abgleich durch Claude am 30.11.2026

**KI-Werkzeug:** Claude (Anthropic), über die vom Projektverfasser eingerichtete GitHub-Verbindung.

**Prompt sinngemäß:** „Lies mein GitHub-Repository `osamaalhelo123/matchday`, aktualisiere deinen Projektfahrplan und nenne fachliche Lücken und die nächsten Schritte. Bitte noch keinen Code schreiben.“

**KI-Beitrag:** Durchsicht der Repository-Unterlagen; Feststellung uneinheitlicher ADR-Statusangaben, Abweichungen des Komponentendiagramms von der vorgegebenen Notation, fehlender KI-Nutzungsnachträge und kleiner Dateipfadfehler; Aktualisierung des Projektfahrplans und Vorschläge für Phase 3.

**Eigener Beitrag / fachliche Verantwortung:**
- Die GitHub-Verbindung für das private MatchDay-Repository selbst eingerichtet und Claude den Zugriff auf die MatchDay-Unterlagen ermöglicht.
- Den aktualisierten Projektstand mit Claude geteilt und dessen Befunde mit den vorhandenen Dateien verglichen.
- Die ADR-Statuskorrektur, die Verschiebung des Systemvergleichs und die Dateinamenkorrektur selbst in GitHub umgesetzt.
- Festgelegt, dass die **Korrektur des Komponentendiagramms mit Claude** erfolgt und dass Gestaltungsvorgaben und spätere Programmierung erst nach Abstimmung beginnen sollen.

### 7. Gesamtverantwortung, Nachprüfung und noch offene Punkte

- **Eigenständig durch den Projektverfasser:** Projektidee und Umfangsentscheidungen; Durchführung und Dokumentation der drei Interviews; Member Checking; Rückfragen beim Professor; Bewertung und Bestätigung von fachlichen Regeln; Bedienung und Pflege des GitHub-Repositories; manuelle Dateiänderungen, Verschiebungen und Commits; Entscheidung über die Architektur und den geplanten Technologieeinsatz.
- **Mit KI erstellt bzw. unterstützt:** Projektfahrplan und Interviewvorlagen (Claude); Strukturierung der Interviewauswertung, Formulierung großer Teile der Markdown-Dokumentation, Diagrammentwürfe, Review- und Traceability-Entwürfe (ChatGPT); späterer Repository-Abgleich und Hinweise zu Architekturfehlern (Claude).
- **Noch nicht durchgeführt:** Programmierung einer lauffähigen MatchDay-App, automatisierte Unit-/Integrationstests, Abnahmeprüfungen, praktische Verifikation der Architektur sowie Umsetzung eines etwaigen gesonderten Änderungsauftrags vom 13.11.
- **Noch nachzutragen, sobald erledigt:** finale UML-Korrektur des Komponentendiagramms, Phase 3/Detailentwurf, Code, tatsächlich ausgeführte Tests und deren Ergebnisse, spätere Releases sowie die Antwort des Professors zur Änderungsanforderung.

**Transparenzhinweis:** Dieser Eintrag wurde am **30.11.2026 rückblickend mit ChatGPT formuliert**. Er soll die tatsächlich geleistete eigene Arbeit und die KI-Beiträge nachvollziehbar darstellen, **ohne einzelne Tätigkeiten auf nicht belegte Tage zu verschieben**. Maßgeblich für konkrete Änderungszeitpunkte bleiben die GitHub-Commits und für die KI-Gespräche die jeweiligen Chatverläufe.

## Nachtrag zur KI-Nutzung – 01.–03.12.2026 (rückblickend ergänzt am 03.12.2026)

**Hinweis zur Nachtragung:** Diese Einträge wurden anhand des Chatverlaufs und der vom Projektverantwortlichen gezeigten GitHub-Ansichten rückblickend zusammengefasst. Sie sind keine zum jeweiligen Tageszeitpunkt angefertigten Protokolle. Frühere Einträge bleiben unverändert. Die eigene Prüfung beschränkt sich auf die unten konkret beschriebenen Aktivitäten; eine Codeimplementierung oder Testdurchführung wird nicht behauptet.

| Zeitraum | Werkzeug und KI-Beitrag | Auftrag / Prompt sinngemäß | Eigene Beiträge, Entscheidungen und Prüfung | Ergebnis / Dateien |
|---|---|---|---|---|
| 01.12.2026 | ChatGPT unterstützte bei der Vorbereitung und Erläuterung des Phase-3-Detailentwurfs und der GitHub-Arbeit; Claude lieferte bzw. bestätigte zuvor die fachliche Phase-3-Checkliste. | „Erkläre die Entwurfsdokumente, prüfe die Konsistenz mit unseren Architekturentscheidungen und leite mich bei Branches und Pull Requests an.“ | Ich bestätigte die fachlichen Detailentscheidungen: geteilte Ränge `1,1,3`, genau ein lokal gespeichertes Turnier, Prüfung von Mannschaftsnamen ohne Beachtung der Groß-/Kleinschreibung und Spielrunden. Ich kontrollierte die Dokumente in GitHub und erstellte den Branch `phase-3-detailentwurf` von `main` sowie Draft Pull Request #47. | Detailentwurf mit Klassendiagramm, Spielplan- und Ergebnisabläufen, Datenmodell/JSON-Schema und Entwurfsprinzipien; zugehörige Dokumente unter `docs/design/`. Ein Teil der Dateien war bereits direkt in `main` entstanden. |
| 01.12.2026 | ChatGPT und Bildgenerierung halfen bei UI-Ideen sowie einer visuellen Designreferenz; ChatGPT bereitete die UI-Dokumentation vor. | „Zeige Designmöglichkeiten, gestalte ein modernes MatchDay-Dashboard und dokumentiere die ausgewählte Oberfläche.“ | Ich verglich mehrere Farbkonzepte, entschied mich ausdrücklich für Design A (dunkel/Schwarz mit kräftigem Grün) und bestätigte die visuelle Referenz. Ich achtete darauf, dass die App ein kleines lokales Liga-MVP bleibt. | `docs/design/06_ui-entwurf.md`, `docs/design/ui-referenz.png`. Das Bild ist ein Mock-up, keine implementierte oder getestete Oberfläche; illustrative Uhrzeiten, Trikots und Grafiken sind keine zusätzlichen Pflichtanforderungen. |
| 02.12.2026 | ChatGPT formulierte und erläuterte technische Konventionen und den geplanten lokalen Startweg. | „Dokumentiere einen verständlichen Coding-Standard und wie die HTML/CSS/JavaScript-Anwendung später lokal gestartet und getestet werden soll.“ | Ich lud die Dateien selbst auf GitHub hoch und kontrollierte die Branch- und Dateiablage. Eine tatsächliche Ausführung der Anwendung fand dabei nicht statt. | `docs/01_coding-standard.md` und `docs/design/07_startweg.md`; Node.js/Tests bzw. lokaler HTTP-Start sind geplant, nicht nachgewiesen. |
| 02.12.2026 | ChatGPT unterstützte beim Abgleich von Anforderungen, User Stories und Traceability mit dem Detailentwurf. | „Passe die vorhandenen Anforderungen, Akzeptanzkriterien und Traceability an die vier bestätigten Detailentscheidungen an, ohne neue REQ-IDs oder Interviewergebnisse zu erfinden.“ | Ich lud die aktualisierten Texte hoch. Durch Windows-Dateinamen mit `(1)` bzw. `(2)` entstanden zunächst versehentlich Duplikate. Ich erkannte den Fehler in GitHub, übernahm beziehungsweise prüfte die richtigen Inhalte und entfernte die zusätzlichen Dateien. | Aktualisierte `docs/requirements/05_anforderungen.md`, `docs/requirements/04_user-stories.md` und `docs/03_traceability.md`; bestehende REQ-IDs 01–17 und aktive NFR-IDs 01–03 beibehalten. |
| 02.–03.12.2026 | ChatGPT erklärte GitHub-Abläufe (Draft/Ready for review, Dateivergleich, Merge, Branch-Löschung und Release) und formulierte Änderungs- und Release-Texte. | „Prüfe mit mir den Phase-3-Pull-Request, korrigiere doppelte Dateinamen und bereite den Meilenstein `v0.2` vor.“ | Ich prüfte die angezeigte Dateiliste und die Meldung zu Merge-Konflikten, stellte Pull Request #47 auf „Ready for review“ und führte ihn selbst in `main` zusammen. Ich aktualisierte `CHANGELOG.md`. Ich klärte außerdem anhand der Professoren-E-Mail vom 01.12., dass keine zusätzliche externe Änderungsanforderung bewertet wird. | Pull Request **#47** wurde erfolgreich gemergt (laut GitHub-Ansicht); `v0.2` ist der gemeinsame Meilenstein **nach Phase 3** und enthält Architektur plus Detailentwurf. Der tatsächliche Veröffentlichungsstatus und Ziel-Commit des GitHub-Releases sind am Repository zu kontrollieren. |
| 03.12.2026 | ChatGPT half bei der rückblickenden KI-Nutzungsdokumentation und der Vorbereitung der Übergabe an Claude für Phase 4. | „Ergänze die nicht dokumentierte KI-Nutzung und fasse alle seit Phase 2 getroffenen Entscheidungen als Arbeitsauftrag für Claude zusammen.“ | Ich veranlasste die Dokumentation und werde ihre Aussagen mit dem Repository vergleichen. Die Erstellung eines neuen Phase-4-Branches und die eigentliche Programmierung folgen erst nach diesem Nachtrag; sie werden nicht als bereits abgeschlossen ausgegeben. | Dieser Nachtrag sowie Übergabeanweisungen; noch **kein** implementierter MatchDay-Code und keine ausgeführten Tests aufgrund dieser Arbeiten. |

**Abgrenzung der KI-Leistungen:** ChatGPT lieferte Erklärungen, Strukturierungs-, Dokumentations- und Textvorschläge sowie die Designreferenz. Claude war bei Projektplanung und Phase-3-Checkliste beteiligt; konkrete Codeentwicklung ist erst für Phase 4 vorgesehen. Fachliche Umfangsentscheidungen, GitHub-Bedienung, Uploads, Dateibereinigung und Pull-Request-Merge wurden durch den Projektverantwortlichen vorgenommen. Vollständige eigene fachliche Prüfungen, die über diese beschriebenen Kontrollen hinausgehen, werden nicht behauptet.

## Phase 4 – Implementierung mit Claude (fortlaufend ab 03.12.2026)

**Hinweis:** Diese Einträge schreibt Claude während der Arbeit. Spalte „Eigene Beiträge“ nennt nur Entscheidungen und Prüfungen, die der Projektverantwortliche tatsächlich getroffen bzw. durchgeführt hat; noch ausstehende Prüfungen sind als ausstehend markiert.

| Datum | Werkzeug und KI-Beitrag | Auftrag / Prompt sinngemäß | Eigene Beiträge, Entscheidungen und Prüfung | Ergebnis / Dateien |
|---|---|---|---|---|
| 03.12.2026 | Claude (Anthropic) prüfte den GitHub-Stand (Branches, Tags `v0.1`/`v0.2`, Releases, Issues #23–#31, CHANGELOG) und schlug acht Umsetzungsschritte vor. | Übergabedatei „Claude-Uebergabe-MatchDay-Phase4.md“: „Prüfe den echten GitHub-Stand, gib eine Ist-Analyse und beginne mit der Implementierung in kleinen, getesteten Schritten.“ | Ich entschied: Startweg **Vite wie dokumentiert**; Claude legt den Branch `phase-4-implementierung` an, committet auf Deutsch und öffnet einen **Draft-Pull-Request**; das Zusammenführen in `main` mache ich selbst. | Ist-Analyse im Chat; Befund, dass im CHANGELOG die Überschrift mitten im Text stand und `v0.1` vor `v0.2` kam. |
| 03.12.2026 | Claude erstellte das Projektgerüst (Issue #23): `package.json`, `vite.config.js`, `eslint.config.js`, `.gitignore`, `src/index.html`, `src/main.js`, `src/styles.css`, `tests/unit/projekt-konfiguration.test.js`; außerdem Nachträge in `07_startweg.md` und `01_coding-standard.md` sowie die Neuordnung des CHANGELOG. | „Richte das technische Projektgerüst passend zum dokumentierten Startweg und Coding-Standard ein.“ | `npm install`, `npm run dev`, `npm test` und `npm run lint` habe ich am selben Tag auf meinem Rechner ausgeführt (siehe nächste Zeilen). **Ausstehend:** abschließende Prüfung und Merge des Draft-Pull-Requests #48. | Von Claude in seiner Umgebung ausgeführt: `npm test` – 5 von 5 Tests bestanden. `npm run lint` und `npm run dev` konnte Claude nicht ausführen (keine Paketinstallation möglich); ersatzweise lokale ESLint-Version 10.1.0 mit nachgebauten Empfehlungsregeln ohne Befund und Seitenaufruf in Chromium über einen einfachen lokalen Server ohne Konsolenfehler. Diese Ersatzprüfungen ersetzen nicht den Start mit Vite. |
| 03.12.2026 | – (eigene Prüfung ohne KI-Ausführung) | – | Ich installierte Git 2.56.1, Node.js v26.14.0 und npm 11.21.3 unter Windows, klonte das Repository in einen eigenen Ordner, checkte `phase-4-implementierung` aus und führte `npm install` (93 Pakete, 0 Sicherheitslücken, Warnung zum `esbuild`-Installationsskript), `npm run dev` (Vite v7.3.8, Seite unter `http://127.0.0.1:5173/` mit Schwarz-Grün-Design und Modulmeldung), `npm test` (5 bestanden, 0 fehlgeschlagen) und `npm run lint` (keine Fehler) aus. Der erste Commit von `package-lock.json` scheiterte an fehlender Git-Identität; nach deren Einrichtung committete und pushte ich die Datei selbst. | `package-lock.json` auf `phase-4-implementierung` (Commit `bc5a7b8`); Ergebnisse in `docs/design/07_startweg.md` §6.1. |
| 03.12.2026 | Claude übernahm die bestätigten Ergebnisse in die Dokumentation, glich den Coding-Standard mit der Konfiguration ab, ergänzte den CHANGELOG um Phase 2 und legte das Issue für den TurnierService an. | Meine Rückmeldung mit vier Entscheidungen und den lokalen Testergebnissen. | Ich entschied: (1) ESLint mit empfohlenen Standardregeln ohne Plugins; (2) Coding-Standard nach Abgleich als angenommen markieren; (3) Phase-2-Architekturarbeiten aus der Git-Historie unter `v0.2` im CHANGELOG ergänzen, ohne Tags/Releases zu ändern; (4) eigenes Issue für den TurnierService. | `docs/01_coding-standard.md` (Status angenommen), `docs/design/07_startweg.md`, `README.md` (Startanleitung als geprüft), `CHANGELOG.md`, neues GitHub-Issue. |
| 03.12.2026 | Claude implementierte Issue #24: `src/domain/konstanten.js`, `validierungs-fehler.js`, `domaenen-validierung.js`, `fachobjekte.js` sowie `tests/unit/domaenen-validierung.test.js` (30 Tests) und `tests/unit/fachobjekte.test.js` (19 Tests); Nachträge in Traceability, Klassendiagramm und CHANGELOG. | „Mach mit Issue #24 – Fachobjekte und Eingabevalidierung weiter; orientiere dich an Anforderungen, Architektur und Entwurf und erkläre alles einfach.“ | Am selben Abend habe ich auf meinem Windows-PC `git pull --ff-only origin phase-4-implementierung`, `npm test` (54 von 54 bestanden, 0 fehlgeschlagen) und `npm run lint` (keine Fehler) ausgeführt (Testprotokoll TL-08, TL-09). | Von Claude ausgeführt: `npm test` – 54 von 54 Tests bestanden. Zusätzlich prüfte Claude mit absichtlich eingebauten Fehlern (z. B. negative Tore erlaubt, Groß-/Kleinschreibung beachtet), dass die Tests diese erkennen. `npm run lint` ersatzweise mit lokaler ESLint 10.1.0 ohne Befund. |
| 03.12.2026 | Claude dokumentierte meinen Windows-Testlauf zu #24 im neuen `docs/testing/02_testprotokoll.md`, setzte meine Entscheidung D-05 um (`pruefePlatzFuerMannschaft`, Aufruf in `erstelleMannschaft`, 6 Tests) und implementierte Issue #25: `src/domain/spielplan-generator.js` mit Kreisverfahren, Freilos und Selbstprüfung sowie `tests/unit/spielplan-generator.test.js` (26 Tests). | „Dokumentiere meine Testergebnisse zu #24. Die neunte Mannschaft soll bereits beim Hinzufügen abgelehnt werden; in der Vorbereitung dürfen weniger als vier Mannschaften vorhanden sein. Beginne dann mit #25 – SpielplanGenerator.“ | Ich traf die Entscheidung D-05 für Issue #49. Am selben Abend habe ich auf meinem Windows-PC `git pull --ff-only origin phase-4-implementierung`, `npm test` (86 von 86 bestanden, 0 fehlgeschlagen) und `npm run lint` (keine Fehlermeldung) ausgeführt (Testprotokoll TL-12). | Von Claude ausgeführt: `npm test` – 86 von 86 bestanden; 11 weitere Gegenproben (G-12 bis G-22) alle erkannt; Lint ersatzweise ohne Befund. Für 4 Mannschaften erzeugt der Generator genau das Beispiel aus `02_datenmodell.md` §3. |
| 03.12.2026 | Claude dokumentierte meinen Windows-Testlauf TL-12 zu #25 und implementierte Issue #26: `src/domain/tabellen-rechner.js` (Punkte, Statistik, Sortierung, Wettbewerbsrang, alphabetische Anzeige bei Gleichstand), Punkt-Konstanten in `konstanten.js` sowie `tests/unit/tabellen-rechner.test.js` (28 Tests); Nachträge in Klassendiagramm, Ergebnis-Ablauf, Traceability und Testprotokoll. | „Dokumentiere meinen Testlauf als TL-12 und ergänze Issue #25. Beginne dann mit Issue #26 – TabellenRechner; neue Funktionen mit automatisierten Tests absichern.“ | Am selben Abend habe ich auf meinem Windows-PC `git pull --ff-only origin phase-4-implementierung`, `npm test` (114 von 114 bestanden, 0 fehlgeschlagen) und `npm run lint` (keine Fehler) ausgeführt und die Tabelle zusätzlich mit `console.table` in PowerShell ausgegeben: Rot Platz 1 mit 3 Punkten, Blau und Gruen gemeinsam Platz 2 mit je 1 Punkt, Gelb Platz 4 mit 0 Punkten (Testprotokoll TL-14). | Von Claude ausgeführt: `npm test` – 114 von 114 bestanden; 11 Gegenproben (G-23 bis G-33) alle erkannt; Lint ersatzweise ohne Befund. Die Rangbeispiele `1, 1, 3` und `1, 2, 2, 2, 5` aus `01_klassendiagramm.md` §4 sind als Tests umgesetzt. |
| 03.12.2026 | Claude dokumentierte meinen Windows-Testlauf TL-14 zu #26 und implementierte Issue #27: `src/storage/local-storage-adapter.js`, `turnier-struktur.js`, `turnier-repository.js`, `speicher-fehler.js` sowie `tests/unit/local-storage-adapter.test.js` (40 Tests) und den ersten Integrationstest `tests/integration/speicherung.test.js` (3 Tests); Nachträge in Datenmodell (§8), Klassendiagramm, Coding-Standard, Traceability und Testprotokoll. | „Dokumentiere meine Ergebnisse als TL-14 und ergänze Issue #26. Beginne dann mit Issue #27 – LocalStorageAdapter.“ | Auf meinem Windows-PC habe ich `npm test` (157 von 157 bestanden, 0 Fehler) und `npm run lint` (keine Fehler) ausgeführt und die Browserprobe gemacht: „Freitagscup“ mit „Team Rot“ gespeichert, nach Neuladen wieder geladen, danach den Speicher bereinigt (Testprotokoll TL-17). | Von Claude ausgeführt: `npm test` – 157 von 157 bestanden; 13 Gegenproben (G-34 bis G-46) alle erkannt; Lint ersatzweise ohne Befund; Probe mit dem echten `localStorage` in Chromium (TL-16). Entwurfsentscheidung: Der Speicher prüft nur die Struktur; die fachliche Prüfung nach dem Laden übernimmt der TurnierService (#49), weil der Speicher laut Komponentendiagramm nicht von den Fachregeln abhängt. |
| 06.12.2026 | Claude trug meinen Testlauf TL-17 nach, setzte die Rückmeldung von Prof. Petersen um (Komponentendiagramm mit TurnierService und getrennten UI-Komponenten; NFRs messbar, NFR-01 als Portabilität; US-01/REQ-01 zusammengeführt; Use-Case-Alternativen mit Schrittbezug) und implementierte #49 (TurnierService, 30 Tests), #28–#30 (Oberfläche im Design A) sowie #31 (README, Code-Traceability). | Übergabedatei vom 06.12.2026: „Setze das Professorenfeedback direkt um und arbeite danach #49, #28, #29, #30 und #31 ab; Tests gezielt, Gegenproben gebündelt in Phase 5.“ | Ich gab die Rückmeldung des Professors weiter, entschied die ID-Form `turnier-001`, `team-1`, … und legte fest, dass die Dokumente erst in der Abschlussphase nummeriert werden (Empfehlung des Professors). Am 06.12.2026 habe ich auf meinem Windows-PC `npm test` (191 von 191), `npm run lint` (fehlerfrei) und den Gesamtablauf mit 5 Mannschaften durchgeführt (Testprotokoll TL-20). | Von Claude ausgeführt: `npm test` – 191 von 191 bestanden (TL-18); Lint ersatzweise ohne Befund; kompletter Ablauf in Chromium bei 1366 × 768 ohne Konsolenfehler (TL-19). Der GitHub-Zugriff fehlte zunächst; die Commits wurden lokal erstellt und nach meiner Neueinrichtung der Berechtigungen am selben Tag ohne Force-Push auf `phase-4-implementierung` übertragen (`1529c0f` → `98cab35`). |
| 06.12.2026 | Claude übertrug die acht lokalen Commits auf `phase-4-implementierung` (Fast-Forward, kein Force-Push, `main` unverändert), prüfte einen frischen Klon (`npm test` 191 von 191), glich Komponentendiagramm und Importe im Code ab und aktualisierte PR #48 sowie die Issues #27–#31 und #49. | „Übernimm alle ausstehenden Schritte selbst: Commits hochladen, PR #48 und Issues aktualisieren, abschließend kontrollieren.“ | Ich richtete die GitHub-Berechtigungen neu ein. Meine Prüfung TL-20 folgte am selben Tag. **Ausstehend:** Prüfung und Merge von PR #48. | Push `1529c0f..98cab35` erfolgreich; Issues bleiben bis zum Merge offen. |

## Phase 5 – Tests mit Claude (ab 06.12.2026)

**Hinweis:** Wie in Phase 4 nennt die Spalte „Eigene Beiträge“ nur, was der Projektverantwortliche tatsächlich entschieden oder geprüft hat.

| Datum | Werkzeug und KI-Beitrag | Auftrag / Prompt sinngemäß | Eigene Beiträge, Entscheidungen und Prüfung | Ergebnis / Dateien |
|---|---|---|---|---|
| 06.12.2026 | Claude (Anthropic) trug meinen Windows-Lauf TL-20 ein, verglich #32 bis #35 mit dem Stand, führte Gegenproben am TurnierService (G-47 bis G-59) und an der Oberfläche (G-60 bis G-71) aus, schrieb einen Integrationstest (Service mit echtem Speicher-Adapter), einen automatisierten Browser-Systemtest für TC-01 bis TC-19 und das Testkonzept; der Systemtest deckte Befund F-01 auf, den Claude behob. | „Prüfe #32 bis #34 und den Systemtest-Auftrag #35 gegen den tatsächlichen Stand; fehlende Gegenproben für Service und Oberfläche, Integrations- und Systemtests durchführen; echte Fehler beheben; Ergebnisse mit IDs im Testprotokoll; Traceability und GitHub aktualisieren.“ | Ich führte am 06.12.2026 TL-20 unter Windows durch und legte fest, dass meine und Claudes Testergebnisse getrennt bleiben. **Ausstehend:** meine Prüfung von Testkonzept, neuen Tests und Korrektur F-01; Lauf von `npm test` (199 Tests) und Lint auf dem neuen Stand unter Windows; TC-18 in Edge; TC-20 mit Testperson; Merge von PR #48. | `docs/testing/01_testkonzept.md`, `tests/integration/turnier-ablauf.test.js`, `tests/system/browser-systemtest.mjs`, `src/ui/spielplan-ansicht.js` (F-01), `eslint.config.js`; Testprotokoll TL-21 bis TL-25, G-47 bis G-71, F-01; Traceability §10. Von Claude ausgeführt: `npm test` 199 von 199, Browser-Systemtest 19 von 19 in Chromium, Lint ersatzweise ohne Befund. |
| 07.12.2026 | Claude (Anthropic) trug meine Windows-Prüfungen vom 07.12. ein (TL-26 bis TL-29, Abweichung A-01), bewertete TC-18 und TC-20 anhand der Nachweise, verschärfte einen Integrationstest für AK-09-05, erstellte die Akzeptanztests (#36), den Testbericht mit Messung der Testabdeckung (#37) und das Bug-Issue #50 für F-01. | „Dokumentiere meine neuen Testergebnisse wahrheitsgemäß, bewerte TC-18/TC-20, erstelle Akzeptanztests und den abschließenden Testbericht, führe Tests und Lint aus und aktualisiere Issues und PR #48.“ | Ich führte am 07.12.2026 unter Windows `npm test` (199 von 199) und `npm run lint` (fehlerfrei) auf `30061ff` aus, prüfte F-01 (`-1`, `1,5` mit Meldung abgelehnt), testete in Edge bei 1366 × 768 mit 5 Mannschaften (Navigation, Ergebnisänderung, Tabelle, Neuladen) und ließ eine Testperson ohne MatchDay-Erfahrung drei Ergebnisse eintragen (29 s, 19 s, 16 s). **Ausstehend:** meine Prüfung von Akzeptanztests und Testbericht; NFR-01-Restpunkte (Chrome unter Windows, Umbenennen/Entfernen in Edge, Versionen); Merge von PR #48. | `docs/testing/03_akzeptanztests.md`, `docs/testing/04_testbericht.md`, `tests/integration/turnier-ablauf.test.js`; Testprotokoll TL-26 bis TL-31, §5 Abweichungen; Traceability §10; Issue #50. Von Claude ausgeführt: `npm test` 199 von 199, Lint ersatzweise ohne Befund, Testabdeckung 98,61 % der Zeilen (TL-30, TL-31). |
| 07.12.2026 | Claude (Anthropic) trug meine Browserprüfung TL-32 (Chrome und Edge unter Windows 11, mit Versionen) und den Nachtrag zu TC-20 ein, bewertete TC-18 erneut (weiterhin teilweise), prüfte Phase 4/5 und PR #48 abschließend und bereitete den Abschluss von v0.3 vor. | „Trage die letzten Testergebnisse ein, lass fehlende Nachweise offen, prüfe alles, setze PR #48 auf ‚Ready for review‘, merge ihn selbst nach `main` und erstelle Tag und Release v0.3 auf dem Merge-Stand.“ | Ich testete am 07.12.2026 unter Windows 11 in Chrome 158.0.8127.108 und Edge 158.0.4370.61 (Edge bei 1366 × 768, 5 Mannschaften): Umbenennen/Entfernen, Navigation, Ergebnisse, Tabelle, Neuladen. Die Einweisungsdauer bei TC-20 habe ich nicht separat gemessen. Ich erteilte Claude **ausdrücklich die Freigabe**, PR #48 selbst zu mergen und v0.3 zu veröffentlichen. | Testprotokoll TL-32, Traceability §10, Akzeptanztests, Testbericht, CHANGELOG-Abschnitt `[v0.3]`, README-Meilensteine. Merge, Tag und Release folgen nach diesem Commit; das Ergebnis steht in PR #48 und im Release v0.3 auf GitHub. |

**Richtigstellung (09.12.2026) zum zweiten Eintrag vom 07.12.2026:** Dort steht, dass Merge, Tag und Release nach dem Commit folgen. Den Merge von PR #48 führte Claude am 07.12.2026 mit meiner ausdrücklichen Freigabe durch (Merge-Commit `b121f4f`). **Tag und Release v0.3 hat Claude nicht erstellt**, weil die Claude-Sitzung keine Tags pushen und keine Releases anlegen durfte (HTTP 403). Ich habe Tag `v0.3` auf `b121f4f` und das Release am 09.12.2026 selbst veröffentlicht.

## Phase 6 und 7 – Änderungsanforderung und Abschluss mit Claude (ab 09.12.2026)

| Datum | Werkzeug und KI-Beitrag | Auftrag / Prompt sinngemäß | Eigene Beiträge, Entscheidungen und Prüfung | Ergebnis / Dateien |
|---|---|---|---|---|
| 09.12.2026 | Claude (Anthropic, Claude Code) legte den Branch `phase-7-abschluss` an, schloss die Dokumentation von CR-01 ab (Phase 6), trug meine Angabe zur Gerätesimulation ein (TL-33) und bewertete TC-18 neu, fasste die Traceability-Matrix zusammen, schrieb einen **Entwurf** der Reflexion, ergänzte diese Datei, nummerierte die Dokumente nach der Empfehlung von Prof. Petersen, korrigierte alle Links, prüfte Tests, Lint und Abgabevorgaben und erstellte die Abschlusskontrolle. | „Erstelle `phase-7-abschluss`, prüfe #3, #35 und #42 bis #46, stelle Traceability, Reflexionsentwurf, KI-Nutzung, README und Abschlusskontrolle fertig, nummeriere die Dokumente, korrigiere Links, prüfe Tests und Abgabevorgaben, Draft-PR nach `main`.“ | Ich gab an, dass die Browserprüfungen in Chrome und Edge mit Gerätesimulation bei 1366 × 768 liefen, und dass die Einweisungsdauer bei TC-20 nicht separat gemessen wurde. **Ausstehend:** meine Überarbeitung der Reflexion in eigenen Worten, meine Prüfung aller Phase-7-Änderungen, Merge, Tags v0.9 und v1.0, Moodle-Abgabe. | Siehe Draft-PR von `phase-7-abschluss`; Ergebnisse in der Abschlusskontrolle. |
| 10.12.2026 | ChatGPT (OpenAI) stellte mir auf meinen Wunsch ein Abschlussinterview mit 18 Reflexionsfragen und formulierte auf Grundlage meiner ausführlichen eigenen Antworten eine überarbeitete Fassung von `docs/04_reflexion.md`. | „Stelle mir alle Fragen gesammelt als Interview; überarbeite danach den bestehenden Reflexionsentwurf anhand meiner Antworten und bereite eine Markdown-Datei für GitHub vor.“ | Ich beantwortete alle 18 Fragen persönlich, bewertete die fertige Fassung inhaltlich und übernahm sie selbst in GitHub auf dem Branch `phase-7-abschluss` mit einem Commit zu #43. Die sprachliche Endfassung entstand mit Unterstützung von ChatGPT; meine eigenen Erfahrungen und Einschätzungen lieferten die Grundlage. | `docs/04_reflexion.md` wurde durch meine geprüfte, persönliche Endfassung ersetzt. PR #51 bleibt bis zu meiner ausdrücklichen Merge-Freigabe offen. |
| 10.12.2026 | Claude (Anthropic, Claude Code) übernahm meine Commits ohne Änderung an Reflexion und KI-Nutzung, trug meinen Windows-Test im frischen Klon ein (TL-35), prüfte den Commit `b266247` für v0.9 (199 von 199 Tests) und aktualisierte Abschlusskontrolle, README und CHANGELOG (Abschnitt `[v1.0]`). | „Hole meine Änderungen ab, ohne persönliche Texte zu überschreiben; dokumentiere meinen Testnachweis ohne erfundene Messwerte; prüfe die Abschlussdokumente; setze PR #51 bei erfüllten Voraussetzungen auf ‚Ready for review‘; nicht mergen, keine Tags.“ | Ich führte am 10.12.2026 den frischen Klon mit `npm.cmd install`, `test`, `run lint` und `run dev` aus und prüfte die App im Browser. | Testprotokoll TL-35, Abschlusskontrolle mit Ablauf bis zur Abgabe; Merge, Tags und Abgabe bleiben bei mir. |

## 5. Zusammenfassung der KI-Nutzung (Stand 10.12.2026)

| Phase | ChatGPT (OpenAI) | Claude (Anthropic) | Eigene Leistung des Projektverantwortlichen |
|---|---|---|---|
| 0–1 Anforderungen | GitHub-Bedienung, Issues, Verdichtung der Interviewprotokolle, Entwürfe für Vision, Ziele, Stories, Anforderungen, Use Cases | Projektfahrplan, Interviewleitfaden und Protokollvorlage | Drei Interviews geführt und protokolliert, Umfangsentscheidungen (18.11.2026), Prüfung und Freigabe v0.1 |
| 2–3 Architektur und Entwurf | Vorbereitung und Formulierung der Architektur- und Entwurfsdokumente (ADRs, Diagrammentwürfe, Klassendiagramm, Datenmodell, Abläufe, UI-Entwurf mit Designreferenz, Coding-Standard, Startweg), Änderungsdokumentation CR-01, GitHub-Abläufe | Repository-Abgleich (30.11.), Phase-3-Checkliste; Überarbeitung des Komponentendiagramms nach Professorenfeedback (06.12.) | Freigabe der Architektur (30.11.), Entscheidungen D-01 bis D-04 (01.12.), Wahl des Designs, Freigabe v0.2 |
| 4 Implementierung | Verständnisfragen, GitHub-Bedienung | Programmcode in `src/`, Unit-Tests, Projektgerüst, Code-Traceability; Merge von PR #48 nach ausdrücklicher Freigabe | Entscheidung D-05, eigene Windows-Testläufe, fachliche Prüfungen und ausdrückliche Freigabe für den Merge von PR #48 |
| 5 Tests | – | Testkonzept, Integrations- und Browser-Systemtest, Gegenproben, Akzeptanztests, Testbericht, Behebung von F-01 | Windows-Tests, Browserprüfungen in Chrome und Edge, Durchführung mit Testperson (TC-20) |
| 6–7 Änderung und Abschluss | Reflexionsinterview mit 18 eigenen Antworten, sprachliche Überarbeitung der Reflexion, GitHub-Anleitung | Abschluss CR-01, Traceability, erster Reflexionsentwurf, Nummerierung, Abschlusskontrolle | Persönliche Antworten, inhaltliche Prüfung und Commit der Reflexion; Tag und Release v0.3 selbst veröffentlicht; PR #51, v0.9, v1.0 und Abgabe noch offen |

**Erklärung zur Verantwortung (vom Projektverantwortlichen vor v1.0 zu bestätigen):**

- [ ] Ich habe alle von KI erzeugten Inhalte gelesen, geprüft und kann jedes Artefakt erklären.
- [ ] Fachliche Entscheidungen (Umfang, D-01 bis D-05, Design) habe ich selbst getroffen.
- [ ] Alle als „U-W“ gekennzeichneten Tests habe ich selbst ausgeführt.
- [ ] Die Reflexion gibt meine persönlichen Erfahrungen und Antworten zutreffend wieder; ChatGPT hat mich bei der sprachlichen Formulierung unterstützt. Ich habe die Endfassung gelesen und fachlich geprüft.
