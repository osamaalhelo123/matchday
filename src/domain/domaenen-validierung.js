/**
 * DomaenenValidierung (Klassendiagramm): zentrale Prüfung von Namen, Mannschaftsanzahl,
 * Endständen und erlaubten Teamänderungen.
 *
 * Die Regeln stehen nur hier (DRY). Die Oberfläche darf zusätzlich prüfen,
 * verlässt sich aber nicht allein darauf (Coding-Standard §3.3).
 * Ungültige Eingaben lösen einen `ValidierungsFehler` mit verständlicher Meldung aus.
 */
import { MAX_TEAMS, MIN_TEAMS, TURNIER_STATUS } from './konstanten.js';
import { FEHLER_CODE, ValidierungsFehler } from './validierungs-fehler.js';

/**
 * Prüft den Turniernamen (REQ-01): Nach dem Entfernen äußerer Leerzeichen darf er nicht leer sein.
 * Äußere Leerzeichen werden wie bei Mannschaftsnamen entfernt (02_datenmodell.md §4).
 *
 * @param {unknown} name Eingabe der Turnierleitung.
 * @returns {string} Bereinigter Turniername.
 * @throws {ValidierungsFehler} `TURNIERNAME_LEER`, wenn kein Name übrig bleibt.
 */
export function pruefeTurniername(name) {
  const bereinigt = entferneRandLeerzeichen(name);
  if (bereinigt === '') {
    throw new ValidierungsFehler(FEHLER_CODE.TURNIERNAME_LEER, 'Bitte gib einen Turniernamen ein.');
  }
  return bereinigt;
}

/**
 * Entfernt Leerzeichen am Anfang und Ende eines Mannschaftsnamens (D-03).
 * Leerzeichen innerhalb des Namens und die Groß-/Kleinschreibung bleiben erhalten.
 *
 * @param {unknown} name Eingabe der Turnierleitung.
 * @returns {string} Bereinigter Name; bei fehlender Eingabe oder keinem Text ein leerer Text.
 */
export function bereinigeTeamname(name) {
  return entferneRandLeerzeichen(name);
}

/**
 * Prüft einen Mannschaftsnamen beim Hinzufügen (REQ-02) und Umbenennen (REQ-03).
 * Doppelte Namen werden ohne Beachtung der Groß-/Kleinschreibung erkannt (D-03).
 *
 * @param {unknown} name Gewünschter Name.
 * @param {Array<{id: string, name: string}>} mannschaften Bereits vorhandene Mannschaften.
 * @param {string} [ausnahmeTeamId] Beim Umbenennen die ID der umbenannten Mannschaft,
 *   damit sie sich nicht selbst als Duplikat blockiert.
 * @returns {string} Bereinigter Name in der gewünschten Schreibweise.
 * @throws {ValidierungsFehler} `TEAMNAME_LEER` oder `TEAMNAME_DOPPELT`.
 */
export function pruefeTeamname(name, mannschaften, ausnahmeTeamId) {
  const bereinigt = bereinigeTeamname(name);
  if (bereinigt === '') {
    throw new ValidierungsFehler(FEHLER_CODE.TEAMNAME_LEER, 'Bitte gib einen Mannschaftsnamen ein.');
  }

  const gesucht = vergleichsform(bereinigt);
  const istDoppelt = mannschaften.some(
    (mannschaft) => mannschaft.id !== ausnahmeTeamId && vergleichsform(mannschaft.name) === gesucht,
  );
  if (istDoppelt) {
    throw new ValidierungsFehler(
      FEHLER_CODE.TEAMNAME_DOPPELT,
      `Eine Mannschaft mit dem Namen „${bereinigt}“ gibt es bereits.`,
    );
  }
  return bereinigt;
}

/**
 * Prüft beim Hinzufügen, ob noch Platz für eine weitere Mannschaft ist (D-05, REQ-02).
 * Höchstens 8 Mannschaften sind erlaubt; weniger als 4 sind in der Vorbereitung zulässig.
 *
 * @param {Array<unknown>} mannschaften Bereits vorhandene Mannschaften.
 * @throws {ValidierungsFehler} `TEAMANZAHL_MAXIMUM`, wenn schon 8 Mannschaften erfasst sind.
 */
export function pruefePlatzFuerMannschaft(mannschaften) {
  if (mannschaften.length >= MAX_TEAMS) {
    throw new ValidierungsFehler(
      FEHLER_CODE.TEAMANZAHL_MAXIMUM,
      `Es sind bereits ${MAX_TEAMS} Mannschaften erfasst. Mehr als ${MAX_TEAMS} Mannschaften sind nicht möglich.`,
    );
  }
}

/**
 * Prüft vor der Spielplanerstellung, ob 4 bis 8 Mannschaften vorhanden sind (REQ-05).
 * Durch D-05 können eigentlich nie mehr als 8 entstehen; die Obergrenze wird hier trotzdem
 * geprüft, damit auch fehlerhafte gespeicherte Daten keinen ungültigen Spielplan erzeugen.
 *
 * @param {Array<unknown>} mannschaften Mannschaften des Turniers.
 * @throws {ValidierungsFehler} `TEAMANZAHL_UNGUELTIG` bei weniger als 4 oder mehr als 8 Mannschaften.
 */
export function pruefeTeamanzahl(mannschaften) {
  const anzahl = mannschaften.length;
  if (anzahl < MIN_TEAMS || anzahl > MAX_TEAMS) {
    throw new ValidierungsFehler(
      FEHLER_CODE.TEAMANZAHL_UNGUELTIG,
      `Für den Spielplan sind ${MIN_TEAMS} bis ${MAX_TEAMS} Mannschaften erforderlich (aktuell: ${anzahl}).`,
    );
  }
}

/**
 * Prüft einen eingegebenen Endstand (REQ-08, REQ-09).
 * Gültig sind nur nichtnegative ganze Zahlen für beide Mannschaften; 0:0 ist gültig.
 * Leere Eingaben, Texte, negative Zahlen und Kommazahlen werden abgewiesen.
 * Wichtig: Eine leere Eingabe darf nie als 0 gewertet werden.
 *
 * @param {unknown} heimTore Tore der Heimmannschaft.
 * @param {unknown} gastTore Tore der Gastmannschaft.
 * @throws {ValidierungsFehler} `ENDSTAND_UNGUELTIG`, wenn mindestens ein Wert ungültig ist.
 */
export function pruefeEndstand(heimTore, gastTore) {
  if (!istGueltigeTorzahl(heimTore) || !istGueltigeTorzahl(gastTore)) {
    throw new ValidierungsFehler(
      FEHLER_CODE.ENDSTAND_UNGUELTIG,
      'Bitte gib für beide Mannschaften eine ganze Zahl ab 0 ein.',
    );
  }
}

/**
 * Prüft, ob die Mannschaftsliste noch geändert werden darf (REQ-15).
 * Änderungen sind nur in der Vorbereitung erlaubt, also bevor der Spielplan erstellt ist.
 *
 * @param {{status: string}} turnier Aktuelles Turnier.
 * @throws {ValidierungsFehler} `TEAMS_GESPERRT`, wenn das Turnier nicht mehr in Vorbereitung ist.
 */
export function pruefeTeamAenderung(turnier) {
  // Bewusst "nicht Vorbereitung" statt "gleich spielplan_erstellt": Bei einem unerwarteten
  // Statuswert bleibt die Mannschaftsliste lieber gesperrt, damit kein Spielplan ungültig wird.
  if (turnier.status !== TURNIER_STATUS.VORBEREITUNG) {
    throw new ValidierungsFehler(
      FEHLER_CODE.TEAMS_GESPERRT,
      'Der Spielplan ist bereits erstellt. Mannschaften können nicht mehr hinzugefügt, umbenannt oder entfernt werden.',
    );
  }
}

function entferneRandLeerzeichen(wert) {
  return typeof wert === 'string' ? wert.trim() : '';
}

function vergleichsform(name) {
  return name.trim().toLowerCase();
}

function istGueltigeTorzahl(wert) {
  return Number.isSafeInteger(wert) && wert >= 0;
}
