/**
 * Fachliche Grenzwerte und Statuswerte von MatchDay an genau einer Stelle (DRY).
 * Quellen: REQ-05 (4 bis 8 Mannschaften) und docs/design/datenmodell.md §4 (Statuswerte).
 */

/** Mindestanzahl Mannschaften für einen Spielplan (REQ-05). */
export const MIN_TEAMS = 4;

/** Höchstanzahl Mannschaften für einen Spielplan (REQ-05). */
export const MAX_TEAMS = 8;

/** Mögliche Werte für `turnier.status` laut Datenmodell. */
export const TURNIER_STATUS = Object.freeze({
  VORBEREITUNG: 'vorbereitung',
  SPIELPLAN_ERSTELLT: 'spielplan_erstellt',
});
