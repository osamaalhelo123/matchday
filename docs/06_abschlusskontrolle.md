# Abschlusskontrolle – MatchDay

**Stand:** 10.12.2026 · **Issues:** #45, #46  
**Geprüfter Stand:** Branch `phase-7-abschluss` (Anwendungscode und Tests seit Commit `a2a5943` unverändert)  
**Geprüft von:** Claude (Umgebung U-C). Punkte, die nur der Projektverantwortliche erledigen kann, sind als **offen** markiert.

## 1. Checkliste der Aufgabe (Abschnitt 6.1)

| Nr. | Vorgabe | Nachweis | Stand |
|---|---|---|---|
| 1 | Alle sieben Artefakte liegen in der empfohlenen Struktur vor | Requirements `docs/requirements/`, Architektur `docs/architecture/`, Detailentwurf `docs/design/`, Implementierung `src/` mit Coding-Standard, Testing `tests/` und `docs/testing/`, Evolution (CHANGELOG, CR-01, Issues, Pull Requests, Tags), Traceability und Reflexion in `docs/`; Lesereihenfolge in der [README](../README.md) | erfüllt |
| 2 | Jede Anforderung hat eine ID und ist in der Traceability-Matrix bis zum Test verfolgbar | [Traceability-Matrix](03_traceability.md): REQ-01 bis REQ-17 und NFR-01 bis NFR-03 bis zum ausgeführten Testfall | erfüllt |
| 3 | Die Software startet mit den Schritten aus der README | Start unter Windows mit `npm install` und `npm run dev` am 03.12.2026 (Startweg) und Gesamtablauf am 06.12.2026 (TL-20). In U-C ist `npm install` nicht möglich; die App lief dort über einen lokalen Server, Browser-Systemtest 19 von 19 (TL-34) | erfüllt; zusätzlich am 10.12.2026 unter Windows in einem frischen Klon mit `npm.cmd install`, `test`, `run lint` und `run dev` erfolgreich (TL-35) |
| 4 | Alle automatisierten Tests laufen durch; bekannte Fehler sind als Issues dokumentiert | `npm test` 199 von 199 (U-W TL-26, U-C TL-34), erfolgreich im frischen Klon (U-W TL-35); ESLint fehlerfrei; einziger gefundener Fehler F-01 als Issue #50 erfasst und behoben | erfüllt |
| 5 | Die Tags v0.1, v0.2, v0.3, v0.9 und v1.0 existieren | `v0.1` (`e538f39`), `v0.2` (`d3baaa5`), `v0.3` (`b121f4f`) vorhanden | **offen:** `v0.9` und `v1.0` (§3) |
| 6 | Impact-Analyse und Umsetzung der Änderungsanforderung sind dokumentiert | [CR-01](02_change-request.md) mit Impact-Analyse, Umsetzung je Artefakt und Prüffällen TC-CR01-01 bis -06 | erfüllt |
| 7 | `reflexion.md` und `ki-nutzung.md` sind vorhanden | [04_reflexion.md](04_reflexion.md) (persönliche Endfassung vom 10.12.2026, #43), [05_ki-nutzung.md](05_ki-nutzung.md) | Reflexion erfüllt; **offen:** die vier Kästchen der Erklärung zur Verantwortung (§5 der KI-Nutzung) abhaken |
| 8 | Repository-Link ist in Moodle eingereicht | – | **offen** |
| – | Privates Repository: Lesezugriff für den Lehrenden | Repository ist privat; die Mitgliederliste ist über Claudes Verbindung nicht einsehbar | **offen:** in GitHub unter Settings → Collaborators prüfen |

## 2. Durchgeführte Prüfungen am 09.12.2026 (U-C)

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 199 von 199 bestanden |
| Lint (lokale Ersatzinstallation von ESLint 10 mit den empfohlenen Regeln) | keine Befunde |
| Browser-Systemtest (Chromium, 1366 × 768) | 19 von 19 Testfällen bestanden; keine Konsolenfehler, keine externen Anfragen |
| Linkprüfung aller relativen Links in Markdown-Dateien | 267 relative Links, 0 fehlerhaft (TL-34) |
| Veraltete Statusangaben in Dokumenten („geplant“, „nicht implementiert“) | in 16 Dokumenten mit datiertem Hinweis „Endstand (09.12.2026)“ ergänzt, Inhalte nicht umgeschrieben; Traceability-Matrix, CR-01, Stakeholder §6, Konflikte §4 und Einleitung der Anforderungen aktualisiert |
| Nummerierung nach Professorenfeedback | 32 Dateien mit `git mv` umbenannt, alle Verweise angepasst |

## 3. Ablauf bis zur Abgabe (nur durch den Projektverantwortlichen, Stand 10.12.2026)

Erledigt: Reflexion (#43), frischer Klon mit Start, Tests und Lint (TL-35), CHANGELOG-Abschnitt `[v1.0]`.

1. In `docs/05_ki-nutzung.md` §5 die vier Kästchen der **Erklärung zur Verantwortung** prüfen und abhaken (Commit auf `phase-7-abschluss`).
2. PR #51 mergen, und zwar **als Merge-Commit** („Create a merge commit“, wie bei #47 und #48), **nicht** mit „Squash“ oder „Rebase“. Nur so bleibt `b266247` in der Historie von `main` erhalten.
3. **Tag `v0.9`** auf `b266247` setzen (Phase 6: CR-01 abgeschlossen; dort 199 von 199 Tests bestanden, geprüft am 10.12.2026).
4. **Tag und Release `v1.0`** auf dem Merge-Commit von PR #51 erstellen.
5. Prüfen, dass Prof. Petersen **Lesezugriff** auf das private Repository hat (Settings → Collaborators).
6. **Repository-Link in Moodle** einreichen, spätestens Fr 18.12.2026, 23:59 Uhr. Commits nach dem Tag v1.0 zählen nicht.
7. Danach die Issues #3, #44 und #46 schließen.

## 4. Bekannte Einschränkungen (dokumentiert, keine Fehler)

- NFR-01: 1366 × 768 nur über Gerätesimulation geprüft, 100 % Zoom nicht ausdrücklich protokolliert, Edge mit 5 statt 4 Mannschaften (A-01).
- NFR-03: Einweisungsdauer der Testperson nicht gemessen.
- Details: [Testbericht](testing/04_testbericht.md) §8.
