/**
 * Feste Codes für fachliche Eingabefehler.
 * Tests und Programmlogik prüfen den Code; der Meldungstext kann sich ändern, ohne Tests zu brechen.
 */
export const FEHLER_CODE = Object.freeze({
  TURNIERNAME_LEER: 'TURNIERNAME_LEER',
  TEAMNAME_LEER: 'TEAMNAME_LEER',
  TEAMNAME_DOPPELT: 'TEAMNAME_DOPPELT',
  TEAMANZAHL_UNGUELTIG: 'TEAMANZAHL_UNGUELTIG',
  TEAMANZAHL_MAXIMUM: 'TEAMANZAHL_MAXIMUM',
  ENDSTAND_UNGUELTIG: 'ENDSTAND_UNGUELTIG',
  TEAMS_GESPERRT: 'TEAMS_GESPERRT',
  KEIN_TURNIER: 'KEIN_TURNIER',
  ERSATZ_NICHT_BESTAETIGT: 'ERSATZ_NICHT_BESTAETIGT',
  MANNSCHAFT_UNBEKANNT: 'MANNSCHAFT_UNBEKANNT',
  SPIELPLAN_VORHANDEN: 'SPIELPLAN_VORHANDEN',
  SPIELPLAN_FEHLT: 'SPIELPLAN_FEHLT',
  SPIEL_UNBEKANNT: 'SPIEL_UNBEKANNT',
});

/**
 * Fehler für eine ungültige Eingabe der Turnierleitung.
 *
 * Warum eine eigene Fehlerart? So kann die Oberfläche fachliche Fehler (verständliche Meldung anzeigen)
 * von Programmierfehlern unterscheiden. Programmierfehler werden als `TypeError` gemeldet und sollten
 * im Betrieb nie auftreten.
 */
export class ValidierungsFehler extends Error {
  /**
   * @param {string} code Ein Wert aus `FEHLER_CODE`.
   * @param {string} meldung Verständlicher deutscher Text für die Anzeige.
   */
  constructor(code, meldung) {
    super(meldung);
    this.name = 'ValidierungsFehler';
    this.code = code;
  }
}
