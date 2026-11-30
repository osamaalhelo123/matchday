# MatchDay – Verteilung und lokaler Start (Phase 2)

**Stand:** 30.11.2026 · **Status:** Architekturentwurf  
**Entscheidung:** MatchDay wird **nicht** über GitHub Pages veröffentlicht. Ein Verteilungsdiagramm ist laut aktuellem Phase-2-Fahrplan nur *falls* GitHub Pages verwendet werden soll erforderlich. Dieses Dokument hält die lokale Verteilung trotzdem nachvollziehbar fest.

## 1. Lokaler Einsatz

```mermaid
flowchart TD
  PC[Windows-PC der Turnierleitung]
  PC --> SRV[Lokaler HTTP-Startweg / statische Dateien]
  PC --> BROWSER[Chrome oder Edge]
  SRV -->|localhost, lokal| BROWSER
  BROWSER --> UI[MatchDay: HTML / CSS / JS]
  BROWSER --> STORAGE[Browserspeicher: localStorage]
  UI --> STORAGE
```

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

**Konsequenz:** Für die im Fahrplan ausdrücklich *bedingte* Aufgabe „Verteilungsdiagramm falls GitHub Pages“ ist hier keine GitHub-Pages-Grafik nötig; die lokale Verteilung ist trotzdem dokumentiert.
