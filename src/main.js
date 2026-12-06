/**
 * Startmodul der App im Browser (Komponentendiagramm: Startmodul).
 *
 * Verbindet die Schichten an genau einer Stelle:
 * LocalStorageAdapter (Persistenz) → TurnierService (Anwendungssteuerung) → drei Ansichten (Präsentation).
 * Nach jeder erfolgreichen Aktion liest das Startmodul den Zustand mit `zustandLesen()` und gibt ihn
 * mit `zeige(zustand)` an alle Ansichten weiter. Fachliche Logik enthält diese Datei nicht.
 *
 * Erscheint nur der Ladehinweis, ist die Seite vermutlich per Doppelklick (file://) statt über
 * „npm run dev“ geöffnet worden (ADR-03).
 */
import { TurnierService } from './app/turnier-service.js';
import { LocalStorageAdapter } from './storage/local-storage-adapter.js';
import { erstelleTurnierAnsicht } from './ui/turnier-ansicht.js';
import { erstelleSpielplanAnsicht } from './ui/spielplan-ansicht.js';
import { erstelleTabellenAnsicht } from './ui/tabellen-ansicht.js';

const service = new TurnierService(new LocalStorageAdapter());

const turnierAnsicht = erstelleTurnierAnsicht({
  wurzel: document.getElementById('turnier'),
  dialog: document.getElementById('ersatz-dialog'),
  service,
  beiAenderung: aktualisiere,
});
const ansichten = [
  turnierAnsicht,
  erstelleSpielplanAnsicht({ wurzel: document.getElementById('spielplan'), service, beiAenderung: aktualisiere }),
  erstelleTabellenAnsicht({ wurzel: document.getElementById('tabelle') }),
];

/** Liest den aktuellen Zustand einmal und zeigt ihn in allen Ansichten an. */
function aktualisiere() {
  const zustand = service.zustandLesen();
  for (const ansicht of ansichten) {
    ansicht.zeige(zustand);
  }
  const titel = document.getElementById('aktuelles-turnier');
  titel.textContent = zustand.turnier ? `Aktuelles Turnier: ${zustand.turnier.name}` : 'Noch kein Turnier angelegt';
}

document.getElementById('aktion-turnier-erstellen').addEventListener('click', () => turnierAnsicht.oeffneNeuesTurnier());
document.getElementById('modul-status')?.remove();
aktualisiere();
