# ADR-02 – Turnierdaten per LocalStorage hinter einer Repository-Schnittstelle

**Status:** Vorgeschlagen · **Datum:** 30.11.2026 · **Verfasser:** MatchDay-Projekt (Architekturentwurf mit KI-Unterstützung)

## Kontext

**REQ-14** verlangt Wiederherstellung der Turnierdaten nach Neuladen und Browserneustart am selben lokalen Startweg. **REQ-17 / RB-05** schließen eine Abhängigkeit von externen Datendiensten aus. Maximal acht Mannschaften und 28 Begegnungen bedeuten geringe Datenmengen.

## Alternativen

- Nur Arbeitsspeicher (Datenverlust nach Neuladen).
- Browser `localStorage`.
- `IndexedDB` (größere und komplexere Datenbestände).
- Externe Datenbank mit Server.

## Entscheidung und Begründung

**Vorgeschlagen:** Ein `ITurnierRepository`-Vertrag kapselt einen **LocalStorageAdapter**. Der Turnierzustand wird als JSON gespeichert; beim Start wird er gelesen und validiert. Eine Version des Datenformats kann im gespeicherten Objekt vorgesehen werden. Die Tabelle wird bei Bedarf aus den Ergebnissen **neu berechnet**, statt separat dauerhaft als zweite Datenwahrheit gepflegt zu werden.

## Positive Konsequenzen

- Lokal und ohne eigene Serverinfrastruktur verwendbar (REQ-14, REQ-17).
- Kleine Datenmenge, einfache Implementierung und leichter Wechsel des Adapters möglich.
- Fachlogik bleibt unabhängig vom Browser-Speicher testbar.

## Negative Konsequenzen / Risiken

- Löschung der Browserdaten, privater Modus und Browserprofile können Turnierdaten verlieren; **kein Backup zugesichert**.
- `localStorage` kann beim Zugriff Fehler werfen oder sein Kontingent überschreiten.
- Daten liegen nur auf dem jeweiligen Gerät und der jeweiligen Origin; kein automatischer Austausch zwischen Geräten.
- `localStorage` ist synchron; bei viel größeren Datenmengen wäre ein anderer Speicher zu prüfen.

## Geplanter Nachweis

- **REQ-14:** Turnier und Ergebnisse nach Neuladen/Neustart an derselben Origin wiederhergestellt.
- **REQ-17:** kompletter Kernablauf ohne Internet.
- Fehlerfall: Speichern verhindern/melden, statt stillschweigend erfolgreiches Speichern anzuzeigen.
