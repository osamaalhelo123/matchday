# MatchDay – Anforderungsdokumentation

**Projekt:** MatchDay · Software Engineering, WS 2026/27  
**Stand:** 28.11.2026  
**Ablage:** `docs/requirements/README.md`  
**Status:** Arbeitsstand vor Requirements-Review und Meilenstein `v0.1`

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
| [Produktvision](vision.md) | Problem, Zielgruppe und Nutzen |
| [Stakeholder und Kontext](stakeholder.md) | Beteiligte, Nutzungssicht und Umfeld |
| [Ziele und Zielbaum](ziele.md) | Angestrebte Zustände und Verknüpfung mit Anforderungen |
| [User Stories](user-stories.md) | Epics, Nutzerwünsche und Akzeptanzkriterien |
| [Funktionale Anforderungen](anforderungen.md) | `REQ-01` bis `REQ-17`: das Verhalten der Anwendung |
| [Use Cases](use-cases.md) | Anwendungsfälle und UML-Diagramm; Bild: [Use-Case-Diagramm](use-case-diagramm.png) |
| [Qualitätsanforderungen](nichtfunktional.md) | Aktive Qualitätsziele `NFR-01` bis `NFR-03`, Randbedingungen und Annahmen |
| [Glossar](glossar.md) | Einheitliche Fachbegriffe |
| [Priorisierung](priorisierung.md) | MoSCoW und 100-Dollar-Ergebnisse der Interviews |
| [Konflikte und Entscheidungen](konflikte.md) | Unterschiedliche Erwartungen und fachlich begründete Beschlüsse |
| [Interviews und Erhebung](erhebung/) | Leitfaden, Protokolle und Auswertung |
| [Systemvergleich](../../systemvergleich.md) | Vergleich bestehender Turnierlösungen (liegt derzeit im Repository-Hauptordner) |
| [Änderungsdokumentation](../change-request.md) | `CR-01` mit Impact-Analyse |
| `docs/traceability.md` (geplant) | Zuordnung von Anforderungen zu Entwurf, Code und Tests; wird noch erstellt |

## 4. Kennungen, Beziehungen und Nachweise

- **Z0–Z4:** Projektziele, mit Teilzielen im [Zielbaum](ziele.md).
- **US-xx / AK-xx-xx:** User Stories und ihre Akzeptanzkriterien.
- **REQ-xx:** Funktionale Anforderungen, einschließlich der Offline-Nutzung als `REQ-17`.
- **NFR-xx:** Messbare Qualitätsanforderungen. Nach dem Professorenfeedback sind **nur NFR-01 bis NFR-03 aktiv**; frühere NFR-04 bis NFR-07 wurden funktional bzw. als Randbedingungen eingeordnet.
- **UC-xx:** Anwendungsfälle; **CR-01:** Änderungsdokumentation.
- **TC-xx:** Geplante Tests. Ergebnisse werden erst nach Durchführung dokumentiert.

Die endgültige Verknüpfung wird über `docs/traceability.md` geführt: **Quelle/Ziel → Anforderung → Use Case/Entwurf → Codemodul → Test**. Architektur, Code und Testergebnisse existieren zum Zeitpunkt dieser Fassung noch nicht vollständig und werden deshalb nicht als nachgewiesen dargestellt.

## 5. Status und nächste Schritte

Diese README ist die **Einleitung zur Anforderungsdokumentation**, nicht die Installationsanleitung. Die [README im Repository-Hauptordner](../../README.md) erhält später Installation, Start und Bedienung der fertigen App.

Vor dem Tag `v0.1` müssen wir noch:

1. Ältere Formulierungen auf die beschlossenen Regeln vom 18.11.2026 abstimmen (insbesondere offene `OFF-xx`-Punkte).
2. Die nach Professorenfeedback korrigierten REQ-/NFR-Zuordnungen in `user-stories.md`, `priorisierung.md` und Querverweisen prüfen.
3. Den Requirements-Review dokumentieren, die erste Traceability-Matrix anlegen und den Meilenstein erst nach Kontrolle markieren.

**Grundsatz:** Eine kleine, korrekte und getestete App ist wichtiger als zusätzliche, unfertige Funktionen.
