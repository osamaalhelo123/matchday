# Projektreflexion – MatchDay

**Stand:** 09.12.2026 · **Issue:** #43  
**Status:** **ENTWURF von Claude (KI).** Er stützt sich nur auf belegte Fakten aus Repository, Issues und Protokollen. Die Reflexion muss vom Projektverantwortlichen **in eigenen Worten überarbeitet** werden; die mit „✎“ markierten Stellen kann nur er selbst ausfüllen. Diesen Hinweis vor `v1.0` entfernen.

## 1. Ausgangslage und Ergebnis

MatchDay sollte eine kleine Web-App für lokale Hobby-Fußballturniere werden. Am Ende steht eine lauffähige Liga-App für 4 bis 8 Mannschaften: Turnier anlegen, Mannschaften verwalten, Spielplan nach dem Kreisverfahren, Ergebnisse eintragen und korrigieren, automatische Tabelle, Speicherung im Browser. Alle 17 MUSS-Anforderungen sind umgesetzt und mit ausgeführten Tests nachgewiesen. Dazu kommen 199 automatisierte Tests und ein Browser-Systemtest, und 71 von 71 absichtlich eingebauten Fehlern wurden erkannt. Die Meilensteine `v0.1` bis `v0.3` wurden über Pull Requests und Tags veröffentlicht.

✎ *Eigene Gesamteinschätzung: Bin ich mit dem Ergebnis zufrieden? Was hat mich überrascht?*

## 2. Was gut funktioniert hat

- **Kleiner, bewusst begrenzter Umfang.** Die Entscheidung vom 18.11.2026 (4–8 Teams, eine einfache Liga, Teamsperre nach dem Spielplan; dokumentiert als CR-01) hat den Entwicklungs- und Testaufwand überschaubar gehalten. Der Trade-off „Zeit gegen Umfang“ ging auf: Lieber eine kleine, vollständig getestete App als viele halbfertige Funktionen (z. B. K.-o.-Modus, Spielerverwaltung).
- **Interviews als Grundlage.** Die drei Interviews mit der 100-Dollar-Methode zeigten klar, dass Tabelle (Ø 21,0) und Spielplan (Ø 18,3) am wichtigsten sind. Das hat die Priorisierung begründet.
- **Durchgehende IDs.** Ziele, Stories, REQ, Use Cases, ADRs, Entscheidungen D-01 bis D-05 und Testfälle hatten von Anfang an feste IDs. Dadurch ließ sich die Traceability-Matrix am Ende vollständig schließen.
- **Getrennte Testumgebungen.** Ergebnisse von Claude (U-C) und eigene Windows-Läufe (U-W) wurden immer getrennt dokumentiert. So ist für jede Aussage klar, wer sie geprüft hat.
- **Schichtenarchitektur.** Domäne und Speicher ließen sich ohne Browser testen, deshalb blieben die Tests schnell und genau.

✎ *Welcher Teil hat mir persönlich am meisten gebracht?*

## 3. Was schwierig war

- **Unklarheit bei der Änderungsanforderung.** Lange war offen, ob neben CR-01 noch ein externer Änderungsauftrag vom 13.11.2026 umzusetzen ist. Erst die Mitteilung von Prof. Petersen vom 01.12.2026 klärte das.
- **Zeitplan.** Am 30.11.2026 lag das Projekt etwa fünf Tage hinter dem Plan, und es gab noch keinen Code. Implementierung und Tests mussten deshalb in die erste Dezemberhälfte verdichtet werden.
- **Werkzeuge und Zugriffe.** Zeitweise fehlte der GitHub-Zugriff für Claude. Außerdem durfte die Claude-Sitzung keine Tags und Releases anlegen, sodass ich `v0.3` selbst veröffentlichen musste.
- **Ein Fehler blieb lange unentdeckt (F-01).** Bei der Toreingabe `-1` blockierte die Browser-Prüfung das Absenden, sodass die Fehlermeldung der App fehlte. Ein früherer manueller Lauf (TL-19) hatte das sogar als „gemeldet“ verbucht, weil noch die Meldung des vorherigen Versuchs sichtbar war. Erst ein automatisierter Systemtest mit Assertions fand den Fehler.
- **Nachweise bei manuellen Tests.** Bei TC-18 und TC-20 fehlten anfangs Angaben wie Browser-Version, Zoomstufe oder Dauer der Einweisung. Sie mussten nachgetragen werden, teilweise ging das nicht mehr.

✎ *Was war für mich als Programmieranfänger am schwersten?*

## 4. Was ich beim nächsten Mal anders machen würde

- Automatisierte Systemtests **früher** einführen, nicht erst nach der Implementierung.
- Für manuelle Tests vorher ein **Protokollblatt** mit allen Pflichtangaben (Browser, Version, Fenstergröße, Zoom, Zeiten, Einweisung) anlegen.
- Offene Fragen an den Lehrenden (z. B. zur Änderungsanforderung) **schriftlich und früh** klären.
- Issues erst mit dem zugehörigen Merge schließen; einige wurden vorzeitig geschlossen.
- Dokumente von Anfang an nummerieren, statt sie in Phase 7 umzubenennen.

✎ *Eigene Punkte ergänzen.*

## 5. Hilfreiche Artefakte und Methoden

- **Projektfahrplan** mit Phasen, Issues und Meilensteinen.
- **Traceability-Matrix** und **Testprotokoll** mit IDs für jeden Lauf (TL-xx), jede Gegenprobe (G-xx) und jeden Befund (F-xx).
- **Gegenproben (Mutationstests):** Sie zeigen, dass die Tests Fehler wirklich bemerken.
- **Pull Requests mit „Closes #…“** und ein CHANGELOG je Meilenstein.

## 6. Einsatz von KI

ChatGPT half vor allem bei Struktur und Formulierung der Anforderungs- und Entwurfsdokumente und bei der GitHub-Bedienung; Claude bei Projektplanung, Programmcode, Tests und Abschlussdokumentation. Die fachlichen Entscheidungen, die Interviews und alle Windows-Tests stammen von mir. Details stehen in der [KI-Nutzung](05_ki-nutzung.md).

✎ *Wie bewerte ich die KI-Unterstützung? Wo musste ich Ergebnisse korrigieren? Was habe ich selbst gelernt? Kann ich jedes Artefakt erklären?*
