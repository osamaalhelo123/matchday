/**
 * Fachobjekte von MatchDay: Turnier, Mannschaft und Spiel (Klassendiagramm).
 *
 * Warum einfache Objekte statt JavaScript-Klassen? Sie entsprechen genau dem JSON-Format aus
 * docs/design/02_datenmodell.md §3. Der Speicheradapter (#27) kann sie dadurch ohne Umwandlung
 * speichern und wieder laden.
 *
 * Die Funktionen verändern übergebene Objekte nie, sondern liefern neue Objekte.
 * So bleibt ein alter Zustand erhalten, falls ein späteres Speichern fehlschlägt (02_datenmodell.md §5).
 */
import { TURNIER_STATUS } from './konstanten.js';
import {
  pruefeEndstand,
  pruefePlatzFuerMannschaft,
  pruefeTeamname,
  pruefeTurniername,
} from './domaenen-validierung.js';

/**
 * @typedef {object} Mannschaft
 * @property {string} id Stabile ID, bleibt beim Umbenennen gleich.
 * @property {string} name Anzeigename in der gewünschten Schreibweise.
 */

/**
 * @typedef {object} Spiel
 * @property {string} id
 * @property {number} runde Organisatorische Spielrunde ab 1, kein Kalenderdatum (D-04).
 * @property {string} heimTeamId
 * @property {string} gastTeamId
 * @property {number|null} heimTore `null`, solange das Spiel nicht gewertet ist.
 * @property {number|null} gastTore `null`, solange das Spiel nicht gewertet ist.
 */

/**
 * @typedef {object} Turnier
 * @property {string} id
 * @property {string} name
 * @property {'vorbereitung'|'spielplan_erstellt'} status
 * @property {Mannschaft[]} mannschaften
 * @property {Spiel[]} spiele
 */

/**
 * Erstellt ein neues Turnier in der Vorbereitung, noch ohne Mannschaften und Spiele (REQ-01).
 *
 * @param {string} id Eindeutige ID des Turniers.
 * @param {unknown} name Eingegebener Turniername.
 * @returns {Turnier}
 * @throws {import('./validierungs-fehler.js').ValidierungsFehler} Wenn der Name leer ist.
 * @throws {TypeError} Wenn die ID fehlt (Programmierfehler).
 */
export function erstelleTurnier(id, name) {
  pruefeId(id, 'Turnier');
  return {
    id,
    name: pruefeTurniername(name),
    status: TURNIER_STATUS.VORBEREITUNG,
    mannschaften: [],
    spiele: [],
  };
}

/**
 * Erstellt eine Mannschaft. Zuerst wird geprüft, ob noch Platz ist (höchstens 8, D-05).
 * Danach wird der Name bereinigt und gegen die vorhandenen Mannschaften auf Duplikate geprüft
 * (REQ-02, D-03).
 *
 * @param {string} id Eindeutige ID der Mannschaft.
 * @param {unknown} name Eingegebener Mannschaftsname.
 * @param {Mannschaft[]} [vorhandeneMannschaften=[]] Bereits vorhandene Mannschaften des Turniers.
 * @returns {Mannschaft}
 * @throws {import('./validierungs-fehler.js').ValidierungsFehler} Bei 8 vorhandenen Mannschaften
 *   oder bei leerem bzw. doppeltem Namen.
 * @throws {TypeError} Wenn die ID fehlt (Programmierfehler).
 */
export function erstelleMannschaft(id, name, vorhandeneMannschaften = []) {
  pruefeId(id, 'Mannschaft');
  pruefePlatzFuerMannschaft(vorhandeneMannschaften);
  return { id, name: pruefeTeamname(name, vorhandeneMannschaften) };
}

/**
 * Erstellt ein noch nicht gespieltes Spiel (beide Torwerte `null`).
 * Spiele werden später vom SpielplanGenerator (#25) erzeugt, nicht von der Turnierleitung eingegeben.
 * Fehler hier sind daher Programmierfehler und werden als `TypeError` gemeldet.
 *
 * @param {string} id Eindeutige ID des Spiels.
 * @param {number} runde Spielrunde, ganze Zahl ab 1.
 * @param {string} heimTeamId ID der Heimmannschaft.
 * @param {string} gastTeamId ID der Gastmannschaft, verschieden von der Heimmannschaft.
 * @returns {Spiel}
 * @throws {TypeError} Bei fehlender ID, ungültiger Runde oder gleicher Heim- und Gastmannschaft.
 */
export function erstelleSpiel(id, runde, heimTeamId, gastTeamId) {
  pruefeId(id, 'Spiel');
  pruefeId(heimTeamId, 'Heimmannschaft');
  pruefeId(gastTeamId, 'Gastmannschaft');
  if (!Number.isSafeInteger(runde) || runde < 1) {
    throw new TypeError(`Ungültige Spielrunde „${runde}“: erwartet wird eine ganze Zahl ab 1.`);
  }
  if (heimTeamId === gastTeamId) {
    throw new TypeError('Eine Mannschaft kann nicht gegen sich selbst spielen.');
  }
  return { id, runde, heimTeamId, gastTeamId, heimTore: null, gastTore: null };
}

/**
 * Trägt einen Endstand ein oder ersetzt einen vorhandenen (REQ-08, REQ-09).
 * Das übergebene Spiel bleibt unverändert; zurück kommt ein neues Spiel-Objekt.
 *
 * @param {Spiel} spiel Bisheriges Spiel.
 * @param {unknown} heimTore Tore der Heimmannschaft.
 * @param {unknown} gastTore Tore der Gastmannschaft.
 * @returns {Spiel} Neues Spiel mit dem Endstand.
 * @throws {import('./validierungs-fehler.js').ValidierungsFehler} Bei ungültigen Torwerten.
 */
export function setzeEndstand(spiel, heimTore, gastTore) {
  pruefeEndstand(heimTore, gastTore);
  return { ...spiel, heimTore, gastTore };
}

/**
 * Gibt an, ob ein Spiel bereits einen Endstand hat. Auch 0:0 ist ein Endstand.
 *
 * @param {Spiel} spiel
 * @returns {boolean}
 */
export function istGewertet(spiel) {
  return spiel.heimTore !== null && spiel.gastTore !== null;
}

function pruefeId(id, bezeichnung) {
  if (typeof id !== 'string' || id.trim() === '') {
    throw new TypeError(`${bezeichnung}: Die ID muss ein nicht leerer Text sein.`);
  }
}
