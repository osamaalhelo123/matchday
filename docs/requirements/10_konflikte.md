# Konflikte und Entscheidungen in der Anforderungsanalyse – MatchDay

**Projekt:** MatchDay · Software Engineering · WS 2026/27  
**Stand:** 28.11.2026  
**Ablage:** `docs/requirements/10_konflikte.md`  
**Status:** Dokumentation bereits identifizierter Unterschiede und Entscheidungen; keine neue Interviewauswertung

> **Endstand (09.12.2026):** Umgesetzt und getestet. Die Nachweise stehen in der [Traceability-Matrix](../03_traceability.md) und den [Akzeptanztests](../testing/03_akzeptanztests.md); der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Zweck und Vorgehen

Die drei Interviews [INT-01](erhebung/interview-01.md), [INT-02](erhebung/interview-02.md) und [INT-03](erhebung/interview-03.md) zeigen teilweise unterschiedliche Erwartungen. Die [bereits vorliegende Gesamtauswertung](erhebung/interview-gesamtauswertung-fuer-claude.md), einschließlich der 100-Dollar-Methode, wurde **nicht verändert**. Hier halten wir fest, welche fachlichen Konflikte oder Entscheidungsspielräume entstanden und wie der Projektverfasser den **MVP-Umfang am 18.11.2026** festgelegt hat.

**Unterscheidung:** Eine unterschiedliche Interviewmeinung ist nicht automatisch ein Streit zwischen Personen. Die hier genannten Konflikttypen sind eine fachliche Einordnung, keine Behauptung über persönliche Auseinandersetzungen oder eine formelle Einigung aller Befragten.

## 2. Konflikte und Entscheidungen

| ID | Thema / Konflikttyp | Unterschiedliche Wünsche bzw. Problem | Entscheidung des Projektverfassers | Begründung und Auswirkung | Beleg |
|---|---|---|---|---|---|
| **K-01** | Mannschaftsgrenze · Sach-/Umfangskonflikt | In den Interviews wurden unterschiedliche sinnvolle Obergrenzen genannt: 10, 20 und 32 Teams. | **4–8 Mannschaften** im MVP. | Deckt die kleinen Hobbyturniere ab und begrenzt Planungs- und Testaufwand. `REQ-05`, `UC-03`, `CR-01`. | Gesamtauswertung, D1; Entscheidung 18.11.2026 |
| **K-02** | Tabellenrang bei Gleichstand · Regelkonflikt | Tordifferenz, Entscheidungsspiel und weitere Kriterien wurden als mögliche Lösungen genannt. | **Punkte → Tordifferenz → erzielte Tore**. Bei vollständiger Gleichheit **gleicher Tabellenplatz**, kein automatisch erzeugtes Entscheidungsspiel. | Die Rangfolge ist eindeutig prüfbar, ohne zusätzliche Spiele zu planen. `REQ-12`, `REQ-13`. | Gesamtauswertung, D5; Entscheidung 18.11.2026 |
| **K-03** | Turniermodi · Umfangs-/Interessenkonflikt | Neben der einfachen Liga kamen Hin-/Rückrunde sowie K.-o.-/Kombinationsformate als Möglichkeiten vor. | **Einmaliges Jeder-gegen-jeden-Ligasystem** als MVP; keine K.-o.-Funktion oder Rückrunde als Pflicht. | Eine vollständige und getestete Liga ist wichtiger als mehrere halbfertige Modi. `REQ-06`, `CR-01`. | Gesamtauswertung, D3/B1; Projektkonzept und Entscheidung 18.11.2026 |
| **K-04** | Teamänderung nach Spielplan · Sachkonflikt | Zunächst war unklar, ob Teams später hinzugefügt, gelöscht oder umbenannt werden sollen. | Vor Spielplanerstellung erlaubt, **danach gesperrt**. | Verhindert ungültige Paarungen und widersprüchliche Endstände. `REQ-02` bis `REQ-04`, `REQ-15`, `UC-02/03`, `CR-01`. | Gesamtauswertung, D7; Entscheidung 18.11.2026 |
| **K-05** | Geräte / Internet · Nutzungs-/Umfangskonflikt | Befragte wünschen Handy-, Tablet- oder Laptop-Nutzung; am Turnierort ist zuverlässiges Internet nicht immer vorhanden. | **Lokale, auf einem Gerät verwendete Web-App**, ohne geräteübergreifende Live-Synchronisierung im MVP. | Geringerer technischer Aufwand; Geräteübergreifende Nutzung ist keine zugesagte Funktion. `REQ-14`, `REQ-16`, `REQ-17`, `RB-01/05`. | Gesamtauswertung E1/E3; Projektkonzept |
| **K-06** | Personenstatistiken · Prioritäts-/Umfangskonflikt | Spielerlisten und detaillierte Statistiken können für große/offizielle Turniere nützlich sein, bei kleinen Hobbyturnieren aber weniger. | **Nicht im MVP.** | Nach den Interviews haben Tabellenberechnung und Spielplan deutlich höhere Priorität als Spielerlisten. | Gesamtauswertung F2; `09_priorisierung.md` |

## 3. Entscheidungsmethode und Verantwortlichkeit

- **Erhebung:** Drei halbstrukturierte Interviews mit Member Checking; Einzelantworten und 100-Dollar-Zahlen bleiben unverändert.
- **Vergleich:** Unterschiedliche Erwartungen wurden aus der bereits abgeschlossenen Interviewauswertung übernommen.
- **Lösung:** Priorisierung des kleinen, lauffähigen Liga-MVP durch den **Projektverfasser** am 18.11.2026. Es wird **keine förmliche Einigung aller Interviewpartner behauptet**.
- **Dokumentation:** Die Entscheidungen sind in [Produktvision](01_vision.md), [Zielen](03_ziele.md), [Anforderungen](05_anforderungen.md), [Use Cases](06_use-cases.md) und [Priorisierung](09_priorisierung.md) nachzuvollziehen. Die Auswirkungen auf den Scope sind in [CR-01](../02_change-request.md) dokumentiert.

## 4. Prüfungen (ursprünglich vor dem Tag v0.1 geplant, Stand 09.12.2026)

- [x] Ältere offene Punkte (`OFF-01` bis `OFF-06`) mit den Entscheidungen vom 18.11.2026 abgeglichen: in [User Stories](04_user-stories.md), [Anforderungen](05_anforderungen.md) §5 und [Stakeholder](02_stakeholder.md) §6; die ursprünglichen Interviewantworten wurden **nicht** geändert.
- [x] Nummern und Verweise kontrolliert: `REQ-01` bis `REQ-17`, nur `NFR-01` bis `NFR-03` aktiv (Requirements-Review v0.1, Traceability).
- [x] Externer Änderungsauftrag: Laut Mitteilung von Prof. Petersen vom 01.12.2026 wird keine zusätzliche externe Änderungsanforderung gestellt; `CR-01` dokumentiert die eigene Umfangsentscheidung und ist umgesetzt ([CR-01](../02_change-request.md)).
- [x] Architekturelemente, Codemodule und Testfälle stehen in der [Traceability-Matrix](../03_traceability.md).

## 5. Quellen

- [Interview-Gesamtauswertung](erhebung/interview-gesamtauswertung-fuer-claude.md) und die drei anonymisierten Einzelinterviews; diese bleiben unverändert.
- [Projektumfang und Priorisierung](09_priorisierung.md), [funktionale Anforderungen](05_anforderungen.md), [Qualitätsanforderungen](07_nichtfunktional.md).
- [Änderungsanforderung CR-01](../02_change-request.md) und Projektentscheidung des Verfassers vom 18.11.2026.
