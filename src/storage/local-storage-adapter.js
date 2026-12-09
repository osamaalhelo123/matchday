/**
 * LocalStorageAdapter (Klassendiagramm; ADR-02; 02_datenmodell.md §3 bis §5; REQ-14, REQ-17).
 *
 * Speichert genau ein Turnier als JSON im Browser-Speicher unter einem festen Schlüssel (D-02)
 * und liest es beim nächsten Start wieder ein. Erfüllt den Vertrag `TurnierRepository`.
 *
 * Gespeichertes Format: { "schemaVersion": 1, "turnier": { … } }
 *
 * Wichtige Regeln aus dem Datenmodell:
 * - Kein Eintrag vorhanden → `laden()` liefert `null` (noch kein Turnier).
 * - Unlesbares JSON, unbekannte Schema-Version oder falsche Struktur → `SpeicherFehler`.
 *   Die gespeicherten Daten werden dabei nie verändert oder gelöscht.
 * - `speichern()` kehrt nur bei Erfolg normal zurück. Schlägt das Schreiben fehl, bleibt der
 *   zuletzt gespeicherte Stand erhalten und es kommt ein `SpeicherFehler`.
 */
import { SPEICHER_FEHLER_CODE, SpeicherFehler } from './speicher-fehler.js';
import { findeStrukturfehler } from './turnier-struktur.js';

/** Fester Schlüssel im Browser-Speicher (02_datenmodell.md §3). */
export const SPEICHER_SCHLUESSEL = 'matchday.turnier.v1';

/** Version des gespeicherten Formats (02_datenmodell.md §4). */
export const SCHEMA_VERSION = 1;

const HINWEIS_UNVERAENDERT = 'Die gespeicherten Daten wurden nicht verändert.';

export class LocalStorageAdapter {
  /**
   * @param {Storage|null} [speicher] Browser-Speicher. Ohne Angabe wird `localStorage` verwendet.
   *   Tests übergeben hier einen Test-Speicher mit `getItem` und `setItem`.
   */
  constructor(speicher) {
    this.speicher = speicher === undefined ? holeBrowserSpeicher() : speicher;
  }

  /**
   * Lädt das gespeicherte Turnier.
   *
   * @returns {import('../domain/fachobjekte.js').Turnier|null} Das Turnier oder `null`, wenn keins gespeichert ist.
   * @throws {SpeicherFehler} Wenn der Speicher fehlt oder die Daten nicht gelesen werden können.
   */
  laden() {
    const speicher = this.#verfuegbarerSpeicher();

    let rohdaten;
    try {
      rohdaten = speicher.getItem(SPEICHER_SCHLUESSEL);
    } catch (fehler) {
      throw new SpeicherFehler(
        SPEICHER_FEHLER_CODE.LADEN_FEHLGESCHLAGEN,
        'Die gespeicherten Turnierdaten konnten nicht gelesen werden.',
        { cause: fehler },
      );
    }
    if (rohdaten === null) {
      return null;
    }

    let daten;
    try {
      daten = JSON.parse(rohdaten);
    } catch (fehler) {
      throw new SpeicherFehler(
        SPEICHER_FEHLER_CODE.DATEN_UNLESBAR,
        `Die gespeicherten Turnierdaten sind beschädigt und können nicht gelesen werden. ${HINWEIS_UNVERAENDERT}`,
        { cause: fehler },
      );
    }

    if (daten?.schemaVersion !== SCHEMA_VERSION) {
      throw new SpeicherFehler(
        SPEICHER_FEHLER_CODE.SCHEMA_UNBEKANNT,
        `Die gespeicherten Turnierdaten haben ein unbekanntes Format. ${HINWEIS_UNVERAENDERT}`,
        { detail: `schemaVersion ist ${JSON.stringify(daten?.schemaVersion)}, erwartet wird ${SCHEMA_VERSION}.` },
      );
    }

    const strukturfehler = findeStrukturfehler(daten.turnier);
    if (strukturfehler) {
      throw new SpeicherFehler(
        SPEICHER_FEHLER_CODE.DATEN_UNGUELTIG,
        `Die gespeicherten Turnierdaten sind unvollständig oder fehlerhaft. ${HINWEIS_UNVERAENDERT}`,
        { detail: strukturfehler },
      );
    }
    return daten.turnier;
  }

  /**
   * Speichert das Turnier und ersetzt damit das bisher gespeicherte (genau ein Turnier, D-02).
   * Ob ein bestehendes Turnier ersetzt werden darf, entscheidet vorher der TurnierService.
   *
   * @param {import('../domain/fachobjekte.js').Turnier} turnier Gültiges Turnier.
   * @throws {TypeError} Wenn das Turnier nicht die vereinbarte Struktur hat (Programmierfehler);
   *   dann wird nichts geschrieben.
   * @throws {SpeicherFehler} Wenn der Browser das Speichern ablehnt, z. B. weil der Speicher voll
   *   oder gesperrt ist. Der zuletzt gespeicherte Stand bleibt erhalten.
   */
  speichern(turnier) {
    const strukturfehler = findeStrukturfehler(turnier);
    if (strukturfehler) {
      throw new TypeError(`Turnier hat nicht die vereinbarte Struktur: ${strukturfehler}`);
    }
    const speicher = this.#verfuegbarerSpeicher();
    const json = JSON.stringify({ schemaVersion: SCHEMA_VERSION, turnier });

    try {
      speicher.setItem(SPEICHER_SCHLUESSEL, json);
    } catch (fehler) {
      throw new SpeicherFehler(
        SPEICHER_FEHLER_CODE.SPEICHERN_FEHLGESCHLAGEN,
        'Das Turnier konnte nicht gespeichert werden. Der zuletzt gespeicherte Stand bleibt erhalten.',
        { cause: fehler },
      );
    }
  }

  #verfuegbarerSpeicher() {
    if (!this.speicher) {
      throw new SpeicherFehler(
        SPEICHER_FEHLER_CODE.SPEICHER_NICHT_VERFUEGBAR,
        'Der Browser-Speicher ist nicht verfügbar. Turnierdaten können nicht gespeichert oder geladen werden.',
      );
    }
    return this.speicher;
  }
}

/**
 * Holt `localStorage`, ohne abzustürzen: In manchen Browser-Einstellungen wirft schon der Zugriff
 * einen Fehler. Dann liefert die Funktion `null`, und `laden`/`speichern` melden einen SpeicherFehler.
 */
function holeBrowserSpeicher() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}
