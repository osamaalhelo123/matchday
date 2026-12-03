/**
 * Startmodul der App im Browser.
 *
 * Später verbindet diese Datei die Schichten (Oberfläche → TurnierService → Speicher).
 * Im Projektgerüst (#23) zeigt sie nur an, dass die ES-Module über den lokalen Server geladen wurden.
 * Erscheint der Text nicht, ist die Seite vermutlich per Doppelklick (file://) statt über
 * "npm run dev" geöffnet worden (siehe ADR-03).
 */
const statusElement = document.getElementById('modul-status');

if (statusElement) {
  statusElement.textContent = 'JavaScript-Module wurden geladen.';
}
