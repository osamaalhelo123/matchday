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

## 3. Weitere KI-Sitzungen

Für jede wichtige neue Sitzung wird dieser Abschnitt ergänzt.

### [Datum] – [Thema]

**KI-Werkzeug:** Claude / ChatGPT

**Prompt (sinngemäß):** ...

**KI-generierte Ergebnisse:** ...

**Eigene Prüfung und Änderungen:** ...

**Übernommene Dateien oder Code:** ...

**Testergebnis (falls zutreffend):** ...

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
2. Kompakte Produktvision (docs/requirements/vision.md) und Ziele/Zielbaum mit UND-/ODER-/EXCLUDE-Bezügen (docs/requirements/ziele.md).
3. Fünf Epics und neun User Stories mit Akzeptanzkriterien (docs/requirements/user-stories.md).
4. Sechzehn funktionale Anforderungen mit REQ-IDs, Prüfbeispielen und Quellenbezügen (docs/requirements/anforderungen.md).
5. Sieben Use-Case-Beschreibungen mit Diagramm und REQ-Zuordnung (docs/requirements/use-cases.md); Diagramm als GitHub-kompatible, UML-orientierte Mermaid-Darstellung.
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

