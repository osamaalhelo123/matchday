# MatchDay – Verteilung und lokaler Start (Phase 2)

**Stand:** 01.12.2026 · **Status:** Architekturentwurf  
**Entscheidung:** MatchDay wird **nicht** über GitHub Pages veröffentlicht, sondern lokal auf einem Rechner gestartet. Die Projektaufgabe verlangt ein Verteilungsdiagramm bei Bedarf. Weil ES-Module einen lokalen HTTP-Startweg brauchen ([ADR-03](adr/ADR-03-javascript-ohne-framework.md)) und die Daten im Browser liegen ([ADR-02](adr/ADR-02-lokale-speicherung.md)), wird die lokale Verteilung hier als UML-Verteilungsdiagramm dokumentiert.

> **Endstand (09.12.2026):** So implementiert und getestet; die Zuordnung zum Code steht in [Komponenten](02_komponenten.md) §2 und der [Traceability-Matrix](../03_traceability.md) §3, die Messwerte zu QS-01 bis QS-03 im [Testbericht](../testing/04_testbericht.md). Der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Lokaler Einsatz

![MatchDay – UML-Verteilungsdiagramm](verteilungsdiagramm.png)

**Notation nach Folie 52:** Knoten = 3D-Quader («device» für Hardware, «executionEnvironment» für Laufzeitumgebungen) · Artefakt = Rechteck mit «artifact» und Dokumentsymbol · Kommunikationspfad = Linie mit Protokoll. **Dateien:** `verteilungsdiagramm.png` (Bild) und `verteilungsdiagramm.svg` (bearbeitbare Quelle) in `docs/architecture/`.

- **Gerät/Knoten:** Ein Windows-Rechner (Laptop oder PC).
- **Laufzeit:** Chrome oder Edge führt den JavaScript-Code im Browser aus.
- **Artefakte:** `index.html`, Stylesheets und JavaScript-Module (endgültige Namen in Phase 3/4).
- **Lokale Bereitstellung:** Ein einfacher lokaler HTTP-Server *nur für die statischen Dateien*. Er übernimmt **keine Turnierberechnung und keine Datenspeicherung**.
- **Speicher:** `localStorage` im Profil des jeweiligen Browsers, gebunden an **dieselbe lokale Adresse/Origin**.
- **Kein externer Dienst** und kein Internet für den Standardbetrieb nach lokalem Start erforderlich (**REQ-17**, **RB-05**).

## 2. Warum nicht einfach die HTML-Datei doppelklicken?

Bei JavaScript-ES-Modulen kann das direkte Öffnen per `file://` an Browser-Sicherheitsregeln scheitern. Ein lokaler HTTP-Start über `http://localhost:...` vermeidet dieses Problem. **Die exakte Startanleitung wird erst mit der tatsächlich gewählten Entwicklungsumgebung in `README.md` festgelegt und getestet.** Es ist bisher kein Startbefehl als erfolgreich getestet zu betrachten.

## 3. Verteilung und Einschränkungen

| Frage | Entscheidung / Folge |
|---|---|
| Öffentliche Website? | **Nein**, nicht Teil des MVP. |
| GitHub Pages? | **Nein**, kein geplanter Standard-Bereitstellungsweg. |
| Andere Smartphones greifen gleichzeitig zu? | **Nein**; keine Synchronisation. |
| Internet notwendig? | **Nein**, nachdem Dateien und Laufzeitwerkzeuge lokal verfügbar sind. |
| Daten auf anderem Browser/anderer Adresse? | Nicht automatisch übertragbar; `localStorage` hängt am Browserprofil und Origin. |
| Datensicherung? | Nicht im MVP garantiert; Löschen des Browserprofils kann Daten entfernen. |

**Konsequenz:** Eine Verteilung über GitHub Pages entfällt. Das Diagramm zeigt die lokale Verteilung, auf die sich REQ-14, REQ-17, RB-01 und RB-05 sowie ADR-02 und ADR-03 beziehen.
