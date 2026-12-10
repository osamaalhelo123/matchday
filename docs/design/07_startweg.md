# MatchDay – Geplanter lokaler Startweg und Entwicklungswerkzeuge

**Stand:** 02.12.2026  
**Status:** Entwurf, noch nicht installiert oder getestet  
**Ablage:** `docs/design/07_startweg.md`  
**Bezug:** [ADR-03](../architecture/adr/ADR-03-javascript-ohne-framework.md), [Verteilung](../architecture/03_verteilung.md), [Coding-Standard](../01_coding-standard.md).

> **Endstand (09.12.2026):** Implementiert und getestet; Nachträge zur Umsetzung stehen in den Umsetzungsabschnitten dieses Dokuments, die Zuordnung zu Code und Tests in der [Traceability-Matrix](../03_traceability.md) §3 und §4. Der Status oben gibt den Stand zum angegebenen Datum wieder.

## 1. Ziel

MatchDay läuft lokal auf **einem Rechner** im Browser (Chrome oder Edge). Alle Turnierberechnungen und die Speicherung erfolgen dort. Für ES-Module werden die statischen Dateien über eine **lokale HTTP-Adresse** statt per Doppelklick (`file://`) geöffnet. Es gibt keinen öffentlichen Backend-Dienst.

## 2. Vorgeschlagene Werkzeuge

| Werkzeug | Aufgabe | Status |
|---|---|---|
| VS Code oder vergleichbarer Editor | HTML, CSS, JS bearbeiten | Vor Implementierung prüfen |
| Node.js (aktuelle LTS-Version) samt npm | Entwicklungsserver und Testläufe | Installation prüfen |
| Vite als **reines lokales Entwicklungswerkzeug** | Statische App im Browser starten, ohne Frontend-Framework | Vorschlag, noch nicht eingerichtet |
| `node:test` | Unit- und Integrationstests | Geplant, noch nicht ausgeführt |
| ESLint (Flat Config) | Statische Codeprüfung | Geplant, noch nicht eingerichtet |
| Chrome und Edge | Visuelle und funktionale Browserkontrolle | Vor Tests prüfen |
| Git und GitHub | Versionierung, Branches, Pull Requests und Releases | Im Projekt bereits verwendet |

**Warum Vite?** Es stellt die Dateien lokal bereit und unterstützt native JavaScript-Module. **Vite ist kein React/Vue-Framework** und führt keine MatchDay-Fachlogik auf einem Server aus. Benötigte Pakete werden einmalig installiert. Danach soll die lokale Entwicklung ohne externen Dienst funktionieren, soweit die Werkzeuge vorhanden sind.

## 3. Vorgesehener Ablauf nach der Implementierung

1. Repository lokal klonen bzw. aktualisieren.
2. Mit VS Code im Repository-Hauptordner öffnen.
3. Bei der erstmaligen Einrichtung die von Claude angelegten npm-Abhängigkeiten installieren (`npm install`; dafür kann zunächst Internet nötig sein).
4. Die App mit dem von Claude eingerichteten Skript starten: **geplant** `npm run dev`.
5. Die angezeigte lokale Adresse im Browser öffnen; **geplant** `http://127.0.0.1:5173/`.
6. Die App im Browser bedienen; Änderungen bleiben im `localStorage` des jeweiligen Browserprofils und **derselben Origin** gespeichert.
7. Mit `npm test` die automatisierten Tests und mit `npm run lint` die statische Prüfung ausführen, **sobald diese Skripte eingerichtet sind**.
8. Server nach der Nutzung im Terminal stoppen (`Strg + C`).

**Achtung:** Diese Befehle sind **Planwerte und aktuell nicht lauffähig**, da `package.json`, die Vite-Konfiguration und der App-Code noch nicht erstellt bzw. geprüft sind. Die exakten Befehle kommen nach der Implementierung in die Root-`README.md`.

## 4. Konfiguration für Claude in Phase 4

- Einfache `package.json` mit ES-Modul-Modus (`"type": "module"`) und eindeutigen Skripten für Start, Tests und Lint.
- Entwicklungsserver an `127.0.0.1` und einen **festen Port** binden (Vorschlag: `5173`); bei belegtem Port **Fehler melden statt still auf anderen Port wechseln**. Dadurch bleibt die `localStorage`-Origin stabil.
- Statische Dateien und Module konsistent aus `src/` bereitstellen. Keine externe Datenbank und kein Server, der Turniere speichert oder berechnet.
- Keine extern geladenen Schriftarten, CDNs oder Bilder als Pflichtbestandteil der App. Die lokal benötigten Assets gehören ins Repository.
- Für Mobilansichten Browser-Entwicklertools nutzen; Zugriff von einem zweiten Smartphone ist **nicht** Teil der lokalen MVP-Verteilung.

## 5. Vor der Freigabe testen und in README dokumentieren

- Lokalen Start **tatsächlich durchführen** und dokumentieren, welche Befehle funktionieren.
- Start in Chrome und Edge prüfen; Responsive-Darstellung am kleinen Viewport prüfen.
- Turnier speichern, Seite neu laden und Wiederherstellung auf **derselben Origin** prüfen.
- Offline-Verhalten **nach lokaler Installation** prüfen, ohne einen externen Dienst zu benötigen.
- Fehlerfall „Port belegt“, leerer Speicher und beschädigte gespeicherte Daten prüfen.

**Status:** Bislang nur Entwurf. Die Umsetzung und Tests finden in Phase 4/5 mit Claude statt.

## 6. Umsetzungsstand in Phase 4 (Nachtrag 03.12.2026)

Auf dem Branch `phase-4-implementierung` (Issue #23) angelegt: `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `.gitignore`, `src/index.html`, `src/main.js`, `src/styles.css` und `tests/unit/projekt-konfiguration.test.js`.

### 6.1 Lokaler Test durch den Projektverantwortlichen (03.12.2026)

**Umgebung:** Windows-PC, Git 2.56.1, Node.js v26.14.0, npm 11.21.3. Repository in einen eigenen lokalen Ordner geklont, Branch `phase-4-implementierung` ausgecheckt. Die Befehle wurden als `npm.cmd …` aufgerufen.

| Befehl | Zweck | Ergebnis am 03.12.2026 |
|---|---|---|
| `npm install` | Vite und ESLint einmalig lokal installieren | Erfolgreich; 93 Pakete installiert, 0 bekannte Sicherheitslücken; `package-lock.json` erzeugt und committet |
| `npm run dev` | App starten | Erfolgreich; Vite v7.3.8, Seite unter `http://127.0.0.1:5173/` erreichbar, Schwarz-Grün-Design sichtbar, Meldung „JavaScript-Module wurden geladen.“ erschienen |
| `npm test` | Automatisierte Tests mit `node --test` | 5 Tests bestanden, 0 fehlgeschlagen (zuvor auch in Claudes Umgebung: 5/5) |
| `npm run lint` | Statische Prüfung mit ESLint | Erfolgreich, keine Fehlermeldung |

Laut `package-lock.json` wurden u. a. Vite 7.3.8, ESLint 10.16.0, `@eslint/js` 10.0.1 und `globals` 16.5.0 installiert.

**Hinweis esbuild:** `npm install` meldete eine Warnung zu einem nicht freigegebenen Installationsskript des Pakets `esbuild` (eine von Vite genutzte Abhängigkeit; laut `package-lock.json` Version 0.28.2 mit Installationsskript). Die Warnung hat den lokalen Start nicht verhindert. Derzeit besteht kein Handlungsbedarf; sollte Vite später nicht mehr starten, ist diese Warnung der erste Prüfpunkt.

**Damit geprüft:** Projektgerüst, Startweg, Testlauf und Lint. **Nicht geprüft:** Turnierfunktionen (noch nicht implementiert), Edge, Mobilansicht, Fehlerfall „Port belegt“ und Offline-Verhalten (siehe §5).
