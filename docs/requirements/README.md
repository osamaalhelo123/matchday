# MatchDay – Anforderungsdokumentation

**Projekt:** MatchDay · Software Engineering, WS 2026/27  
**Stand:** 09.12.2026  
**Ablage:** `docs/requirements/README.md`  
**Status:** Abgeschlossen und geprüft (Requirements-Review zu `v0.1`); alle Anforderungen sind umgesetzt und getestet (siehe Traceability-Matrix)

## 1. Zweck und Zielgruppe

Diese Dokumentation beschreibt die Anforderungen an **MatchDay**, eine kleine Anwendung für die Organisation lokaler Hobby-Fußballturniere. Sie richtet sich an den Projektverfasser, den Lehrenden und die spätere Umsetzung und Prüfung der Software.

Ausgangspunkt sind das MatchDay-Projektkonzept, drei Interviews mit potenziellen Nutzenden, ein Vergleich bestehender Turnierlösungen und die Projektaufgabe im Modul Software Engineering. Die Dokumente sollen erklären, **welches Problem gelöst werden soll, wer die Anwendung verwendet und welche Funktionen und Qualitätsmerkmale überprüfbar zugesagt werden**.

## 2. Geltungsbereich der ersten Version

MatchDay wird als **lokale Liga-Web-App** für **4–8 Mannschaften** geplant. Der Pflichtumfang besteht aus:

- Turnier anlegen und Mannschaften **vor** der Spielplanerstellung verwalten.
- Automatisch genau eine **Jeder-gegen-jeden-Runde** erzeugen.
- Endstände eingeben und korrigieren.
- Eine Bundesliga-artige Tabelle mit Spielen, Siegen, Unentschieden, Niederlagen, Toren, Gegentoren, Tordifferenz und Punkten berechnen.
- Platzierung nach **Punkten → Tordifferenz → erzielten Toren**; bei vollständiger Gleichheit gleicher Platz.
- Mannschaftsänderungen nach Spielplanerstellung sperren und Turnierdaten auf dem verwendeten Gerät erhalten.

**Nicht zum Pflichtumfang** gehören K.-o.-Modus, Hin-/Rückrunde, Spielerverwaltung, Benutzerkonten, Online-Livezugang und Synchronisierung verschiedener Geräte. Ein weiterer Modus ist nur eine mögliche spätere Erweiterung.

## 3. Dokumente und Gliederung

| Dokument | Inhalt |
|---|---|
| [Produktvision](01_vision.md) | Problem, Zielgruppe und Nutzen |
| [Stakeholder und Kontext](02_stakeholder.md) | Beteiligte, Nutzungssicht und Umfeld |
| [Ziele und Zielbaum](03_ziele.md) | Angestrebte Zustände und Verknüpfung mit Anforderungen |
| [User Stories](04_user-stories.md) | Epics, Nutzerwünsche und Akzeptanzkriterien |
| [Funktionale Anforderungen](05_anforderungen.md) | `REQ-01` bis `REQ-17`: das Verhalten der Anwendung |
| [Use Cases](06_use-cases.md) | Anwendungsfälle und UML-Diagramm; Bild: [Use-Case-Diagramm](use-case-diagramm.png) |
| [Qualitätsanforderungen](07_nichtfunktional.md) | Aktive Qualitätsziele `NFR-01` bis `NFR-03`, Randbedingungen und Annahmen |
| [Glossar](08_glossar.md) | Einheitliche Fachbegriffe |
| [Priorisierung](09_priorisierung.md) | MoSCoW und 100-Dollar-Ergebnisse der Interviews |
| [Konflikte und Entscheidungen](10_konflikte.md) | Unterschiedliche Erwartungen und fachlich begründete Beschlüsse |
| [Interviews und Erhebung](erhebung/) | Leitfaden, Protokolle und Auswertung |
| [Systemvergleich](erhebung/systemvergleich.md) | Vergleich bestehender Turnierlösungen |
| [Requirements-Review v0.1](11_review-v0.1.md) | Prüfung der Anforderungen vor dem Meilenstein v0.1 |
| [Änderungsdokumentation](../02_change-request.md) | `CR-01` mit Impact-Analyse, umgesetzt und geprüft |
| [Traceability-Matrix](../03_traceability.md) | Zuordnung von Anforderungen zu Architektur, Entwurf, Code und Tests |

## 4. Kennungen, Beziehungen und Nachweise

- **Z0–Z4:** Projektziele, mit Teilzielen im [Zielbaum](03_ziele.md).
- **US-xx / AK-xx-xx:** User Stories und ihre Akzeptanzkriterien.
- **REQ-xx:** Funktionale Anforderungen, einschließlich der Offline-Nutzung als `REQ-17`.
- **NFR-xx:** Messbare Qualitätsanforderungen. Nach dem Professorenfeedback sind **nur NFR-01 bis NFR-03 aktiv**; frühere NFR-04 bis NFR-07 wurden funktional bzw. als Randbedingungen eingeordnet.
- **UC-xx:** Anwendungsfälle; **CR-01:** Änderungsdokumentation.
- **TC-xx:** Testfälle `TC-01` bis `TC-20`; Ergebnisse im [Testprotokoll](../testing/02_testprotokoll.md).

Die endgültige Verknüpfung wird über `docs/03_traceability.md` geführt: **Quelle/Ziel → Anforderung → Use Case/Entwurf → Codemodul → Test**. Architektur, Code und Testergebnisse sind dort vollständig nachgewiesen.

## 5. Status

Diese README ist die **Einleitung zur Anforderungsdokumentation**, nicht die Installationsanleitung; Installation, Start und Bedienung stehen in der [README im Repository-Hauptordner](../../README.md). Die Dateien sind in Lesereihenfolge nummeriert (`01_vision.md` bis `11_review-v0.1.md`); die Unterlagen der Erhebung in `erhebung/` behalten ihre ursprünglichen Namen.

Die Anforderungen wurden im Requirements-Review zu `v0.1` geprüft, offene Punkte `OFF-01` bis `OFF-06` sind entschieden ([Stakeholder](02_stakeholder.md) §6), und alle 17 Anforderungen sowie NFR-01 bis NFR-03 sind umgesetzt und getestet ([Traceability-Matrix](../03_traceability.md), [Akzeptanztests](../testing/03_akzeptanztests.md)).

**Grundsatz:** Eine kleine, korrekte und getestete App ist wichtiger als zusätzliche, unfertige Funktionen.
