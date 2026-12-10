# Projektreflexion – MatchDay

**Stand:** 10.12.2026  
**Issue:** #43  
**Projekt:** MatchDay – Software Engineering

## 1. Ausgangslage und Ergebnis

Ziel meines Projekts MatchDay war die Entwicklung einer Webanwendung zur Organisation kleiner Hobby-Fußballturniere. Die Anwendung ermöglicht es, eine Liga mit vier bis acht Mannschaften zu erstellen, einen Spielplan automatisch zu generieren, Ergebnisse einzutragen und zu korrigieren sowie eine automatisch berechnete Ligatabelle anzuzeigen. Außerdem werden die Turnierdaten lokal im Browser gespeichert.

Ich bin mit dem bisherigen Ergebnis sehr zufrieden. Die Anwendung erfüllt meine festgelegten Anforderungen und funktioniert so, wie ich es mir vorgestellt habe. In einigen Bereichen ist sie sogar besser geworden als erwartet. Besonders positiv überrascht hat mich, wie gut die automatische Spielplanerstellung und die Berechnung der Tabelle funktionieren.

Ursprünglich hätte ich gerne eine umfangreichere Anwendung mit mehreren Spielmodi entwickelt. Da es jedoch mein erstes größeres Softwareprojekt war und ich relativ spät mit der Umsetzung begonnen habe, habe ich mich bewusst auf einen überschaubaren Funktionsumfang konzentriert. Rückblickend war das eine sinnvolle Entscheidung.

Meine Lieblingsfunktion ist die automatische Ligatabelle. Sobald ein Spielergebnis eingetragen oder korrigiert wird, werden Punkte, Siege, Unentschieden, Niederlagen, Tore, Gegentore, Tordifferenz und Tabellenplätze neu berechnet. Ohne diese Funktion müsste man alle Werte manuell verwalten. Gerade für Hobbyturniere sehe ich darin einen großen praktischen Nutzen.

Bis zum aktuellen Projektstand wurden alle 17 MUSS-Anforderungen umgesetzt und nachgewiesen. Die Qualitätssicherung umfasst unter anderem 199 automatisierte Unit- und Integrationstests, 19 erfolgreiche Browser-Systemtests und 71 erkannte Gegenproben mit absichtlich eingebauten Fehlern. Die Zwischenversionen v0.1, v0.2 und v0.3 wurden veröffentlicht.

## 2. Was gut funktioniert hat

### Strukturierte Projektorganisation

Besonders gut funktioniert hat die strukturierte Arbeitsweise. Durch den Projektfahrplan, die GitHub-Issues, Branches, Pull Requests und Meilensteine konnte ich jederzeit nachvollziehen, welche Aufgaben bereits erledigt waren, woran gerade gearbeitet wurde und welche Schritte noch ausstanden.

Vor dem Projekt war mir nicht bewusst, wie hilfreich GitHub für die Organisation eines größeren Softwareprojekts sein kann. Ich habe gelernt, dass GitHub nicht nur zur Speicherung von Programmcode dient, sondern auch die Planung, Dokumentation und Nachverfolgung von Arbeitsschritten unterstützt.

Die detaillierte Dokumentation war zwar aufwendig, hat aber gleichzeitig dafür gesorgt, dass ich nicht den Überblick verloren habe. Besonders die Aufteilung in kleine Aufgaben hat mir geholfen, systematisch vorzugehen.

### Interviews und Anforderungsanalyse

Die drei Interviews mit potenziellen Nutzern waren ebenfalls sehr hilfreich. Da ich selbst Fußball spiele, kannte ich bereits einige Probleme bei der Organisation von Hobbyturnieren.

Deshalb haben mich die Ergebnisse der Interviews nicht grundsätzlich überrascht. Viele Wünsche der Befragten stimmten mit meinen eigenen Erfahrungen überein.

Trotzdem waren die Interviews wichtig, weil ich dadurch meine persönlichen Annahmen überprüfen und herausfinden konnte, welche Funktionen für andere Nutzer besonders relevant sind. Mithilfe der 100-Dollar-Methode wurde deutlich, dass die Ligatabelle und die Spielplanerstellung besonders wichtig sind. Diese Ergebnisse haben meine Priorisierung unterstützt.

### Rückmeldungen des Professors

Die Gespräche mit Prof. Petersen haben mir sehr geholfen. Er hat sowohl positive Ergebnisse als auch Verbesserungsmöglichkeiten angesprochen.

Besonders wichtig war für mich, dass ich dadurch erkennen konnte, welche Teile meiner Arbeit bereits den Erwartungen entsprachen und welche ich noch überarbeiten sollte. Unter anderem habe ich Anforderungen und Diagramme anhand seiner Hinweise sowie der Vorlesungsunterlagen erneut überprüft und verbessert.

Die Rückmeldungen waren eine wichtige Ergänzung zu den Skripten. Sie haben mir mehr Sicherheit gegeben, dass ich die Aufgabenstellung richtig verstehe und keine wesentlichen Anforderungen übersehe.

### Automatische Tests und Qualitätssicherung

Ich habe außerdem erkannt, wie wichtig systematische Tests sind. Eine Anwendung kann im normalen Gebrauch funktionieren und trotzdem Fehler enthalten.

Durch die Unit-, Integrations- und Browser-Systemtests konnten Funktionen gezielt überprüft werden. Die Gegenproben zeigten zusätzlich, dass die Tests nicht nur erfolgreich durchlaufen, sondern bestimmte Fehler tatsächlich erkennen können.

Auch meine eigenen Tests unter Windows haben mir geholfen, das Verhalten der Anwendung besser zu verstehen.

## 3. Schwierigkeiten und Herausforderungen

### Dokumentation und Zeitplanung

Die größte Herausforderung war für mich nicht die Programmierung selbst, sondern die umfangreiche Dokumentation und die Zeitplanung.

Zu Beginn hatte ich Bedenken, dass ich das Projekt möglicherweise nicht rechtzeitig abschließen könnte. Ich hatte relativ spät angefangen und musste viele Anforderungen, Diagramme und Dokumente erstellen.

Als ich mich intensiver mit dem Projekt beschäftigte und teilweise vier bis fünf Stunden täglich daran arbeitete, merkte ich jedoch, dass ich gute Fortschritte machte.

Die einzelnen Aufgaben waren für mich meistens nicht übermäßig schwierig. Herausfordernd war vor allem ihre große Anzahl. Durch die strukturierte Bearbeitung der Issues konnte ich diese Herausforderung besser bewältigen.

### Unklare Aufgabenstellungen

Eine weitere Schwierigkeit war die zeitweise unklare Änderungsanforderung. Ich wusste zunächst nicht genau, welche zusätzliche Umsetzung erwartet wurde und ob ich mit den nächsten Projektphasen fortfahren sollte.

Ich hatte die Sorge, später bereits abgeschlossene Arbeiten erneut bearbeiten zu müssen, falls eine Anforderung fehlte.

Nachdem Prof. Petersen mitgeteilt hatte, dass die zusätzliche externe Änderungsanforderung nicht mehr verpflichtend ist, konnte ich den weiteren Projektverlauf besser planen.

Auch die Erstellung der UML- und Architekturdiagramme war anspruchsvoll. Ich musste darauf achten, dass die Diagramme fachlich korrekt waren und gleichzeitig die Vorgaben aus den Vorlesungsunterlagen erfüllten. Einige Darstellungen wurden deshalb mehrfach überarbeitet.

### Fehler und Testnachweise

Ein konkretes Beispiel aus der Qualitätssicherung war der Fehler F-01 bei der Eingabe ungültiger Spielergebnisse. Die eingebaute Browservalidierung verhinderte zunächst, dass die Anwendung ihre eigene Fehlermeldung anzeigen konnte. Der Fehler wurde durch einen automatisierten Browser-Systemtest erkannt und anschließend behoben.

Außerdem wurde deutlich, wie wichtig vollständige Testprotokolle sind. Bei manuellen Browserprüfungen fehlten zunächst einzelne Angaben, beispielsweise zu den Testumgebungen oder zur Einweisungsdauer einer Testperson.

Diese Erfahrungen haben mir gezeigt, dass nicht nur die Durchführung eines Tests wichtig ist, sondern auch dessen nachvollziehbare Dokumentation.

## 4. Was ich beim nächsten Projekt anders machen würde

Bei einem neuen Softwareprojekt würde ich vor allem früher mit der Planung und Umsetzung beginnen.

Obwohl ich mit MatchDay sehr zufrieden bin, habe ich das Gefühl, dass ich mit mehr Zeit einen noch größeren Funktionsumfang hätte entwickeln können. Ich hätte beispielsweise gerne verschiedene Turniermodi eingebaut.

Außerdem würde ich folgende Verbesserungen berücksichtigen:

- Die zeitliche Planung von Anfang an großzügiger gestalten und genügend Zeit für Dokumentation und Tests einplanen.
- Bei unklaren Anforderungen früher Rückfragen an den Lehrenden stellen.
- Automatisierte Systemtests möglichst früh vorbereiten, damit Fehler schneller erkannt werden.
- Für manuelle Tests vorab vollständige Protokollvorlagen erstellen.
- Dokumente von Anfang an einheitlich benennen und nummerieren.
- GitHub-Issues erst schließen, wenn die zugehörigen Änderungen tatsächlich integriert und überprüft wurden.

Ich möchte MatchDay möglicherweise auch nach dem Abschluss des Moduls weiterentwickeln. Besonders interessant wäre für mich ein zusätzlicher K.-o.-Modus.

Langfristig könnte ich mir vorstellen, die Anwendung gemeinsam mit Freunden bei unseren eigenen Fußballturnieren einzusetzen. Es wäre für mich eine schöne Erfahrung, wenn aus dem Hochschulprojekt eine Anwendung wird, die wir tatsächlich im Alltag nutzen.

## 5. Hilfreiche Methoden und persönlicher Lernfortschritt

Durch MatchDay habe ich nicht nur technische Kenntnisse erworben, sondern auch besser verstanden, wie ein Softwareprojekt von der ersten Idee bis zu einer funktionsfähigen Anwendung aufgebaut wird.

Besonders hilfreich waren für mich der Projektfahrplan, die GitHub-Issues, die Interviews, die Anforderungen mit festen Kennungen, die Architekturdiagramme, die Traceability-Matrix und die Testprotokolle.

Die Traceability-Matrix hat mir gezeigt, wie Anforderungen, Entwurf, Implementierung und Tests miteinander verbunden sind.

Außerdem habe ich gelernt, wie ich mit GitHub und PowerShell arbeite, die Anwendung lokal starte und Tests ausführe.

Eine wichtige Erkenntnis war für mich, dass Software Engineering nicht nur aus Programmierung besteht. Anforderungen müssen verstanden, Entscheidungen begründet, Arbeitsschritte organisiert und Ergebnisse überprüft werden.

Das Modul hat mir insgesamt viel Spaß gemacht. Während des Projekts habe ich gemerkt, dass mir die strukturierte Entwicklung einer Anwendung mehr Freude bereitet, als ich ursprünglich erwartet hatte.

## 6. Einsatz von KI und Eigenleistung

Bei MatchDay habe ich ChatGPT und Claude als unterstützende Werkzeuge verwendet.

ChatGPT hat mich insbesondere bei der Organisation, den GitHub-Arbeitsschritten, der Anforderungsanalyse und der Erstellung sowie Überarbeitung von Dokumentationsentwürfen unterstützt. Auch bei der Planung und Formulierung einzelner GitHub-Issues war ChatGPT hilfreich.

Claude hat einen wesentlichen Beitrag zur Projektplanung geleistet und ab der Implementierungsphase besonders bei der Programmierung, der Erstellung automatisierter Tests und der späteren Dokumentationsbearbeitung unterstützt.

Meine persönlichen Aufgaben umfassten die fachlichen Entscheidungen, die Durchführung und Auswertung der Interviews, die Berücksichtigung der Professorenrückmeldungen, das Prüfen und Überarbeiten der Dokumente sowie die manuellen Tests unter Windows. Auch die GitHub-Arbeitsschritte und Veröffentlichungen habe ich teilweise selbst durchgeführt.

Mir war wichtig, die KI-Ergebnisse nicht einfach ungeprüft zu übernehmen. Ich habe die erstellten Dokumente mit den Vorlesungsunterlagen und den Anforderungen verglichen und bei Unklarheiten nachgefragt.

Dabei gab es auch Ergebnisse, die korrigiert werden mussten, beispielsweise Inhalte, die in unpassenden Dokumenten eingeordnet waren, oder Aussagen, die noch einmal genauer überprüft werden mussten.

Besonders beim Ausführen von Befehlen und Tests habe ich versucht zu verstehen, warum ein bestimmter Schritt notwendig ist und welche Wirkung er hat. Dadurch konnte ich trotz der KI-Unterstützung neue Kenntnisse erwerben.

Gleichzeitig ist mir bewusst geworden, dass ich nicht jeden Teil des automatisch erstellten Programmcodes selbst entwickelt habe. Deshalb war es für mich umso wichtiger, die Funktionen praktisch zu überprüfen und mir die wesentlichen Zusammenhänge erklären zu lassen.

Die KI hat mir viel Arbeit erleichtert, war für mich aber kein Ersatz für eigene Entscheidungen, Qualitätskontrolle und das Verständnis der Projektergebnisse.

Die ausführliche Dokumentation der eingesetzten KI-Werkzeuge befindet sich in der [KI-Nutzung](05_ki-nutzung.md).

## 7. Persönliches Fazit

Insgesamt bin ich stolz auf das Ergebnis von MatchDay. Trotz des späten Starts und der umfangreichen Dokumentationsarbeit konnte ich eine funktionierende und systematisch getestete Anwendung entwickeln lassen und den Entwicklungsprozess aktiv begleiten.

Besonders wertvoll waren für mich die Erfahrungen mit GitHub, die strukturierte Projektplanung, die Rückmeldungen des Professors und das Verständnis dafür, wie Anforderungen, Architektur, Implementierung und Tests zusammenhängen.

Eine meiner wichtigsten Erkenntnisse ist, dass es in der Softwareentwicklung unterschiedliche Wege geben kann, ein vergleichbares Ziel zu erreichen. Im Austausch mit Kommilitonen habe ich gesehen, dass verschiedene Technologien, Werkzeuge und Vorgehensweisen genutzt werden können.

Entscheidend ist aus meiner Sicht nicht, dass alle denselben Weg wählen, sondern dass die Lösung nachvollziehbar entwickelt wird und die Anforderungen erfüllt.

Das Projekt hat mein Interesse an Software Engineering verstärkt. Ich möchte die gewonnenen Erfahrungen in zukünftigen Projekten nutzen und kann mir gut vorstellen, MatchDay auch unabhängig vom Studium weiterzuentwickeln.
