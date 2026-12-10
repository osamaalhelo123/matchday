/**
 * Feste Codes für Fehler beim Speichern und Laden.
 * Tests und Programmlogik prüfen den Code; der Meldungstext ist für die Turnierleitung gedacht.
 */
export const SPEICHER_FEHLER_CODE = Object.freeze({
  SPEICHER_NICHT_VERFUEGBAR: 'SPEICHER_NICHT_VERFUEGBAR',
  LADEN_FEHLGESCHLAGEN: 'LADEN_FEHLGESCHLAGEN',
  DATEN_UNLESBAR: 'DATEN_UNLESBAR',
  SCHEMA_UNBEKANNT: 'SCHEMA_UNBEKANNT',
  DATEN_UNGUELTIG: 'DATEN_UNGUELTIG',
  SPEICHERN_FEHLGESCHLAGEN: 'SPEICHERN_FEHLGESCHLAGEN',
});

/**
 * Fehler beim Zugriff auf den Browser-Speicher (ADR-02, 02_datenmodell.md §5).
 *
 * `message` ist eine verständliche deutsche Meldung für die Anzeige.
 * `detail` enthält – falls vorhanden – den technischen Grund, z. B. welches Feld fehlerhaft ist.
 * `cause` enthält – falls vorhanden – den ursprünglichen Fehler des Browsers.
 */
export class SpeicherFehler extends Error {
  /**
   * @param {string} code Ein Wert aus `SPEICHER_FEHLER_CODE`.
   * @param {string} meldung Verständliche deutsche Meldung.
   * @param {{detail?: string, cause?: unknown}} [zusatz] Technischer Grund und ursprünglicher Fehler.
   */
  constructor(code, meldung, { detail = '', cause } = {}) {
    super(meldung, cause === undefined ? undefined : { cause });
    this.name = 'SpeicherFehler';
    this.code = code;
    this.detail = detail;
  }
}
