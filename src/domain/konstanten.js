/**
 * Fachliche Grenzwerte und Statuswerte von MatchDay an genau einer Stelle (DRY).
 * Quellen: REQ-05 (4 bis 8 Mannschaften), REQ-10 (Punkte 3/1/0) und docs/design/02_datenmodell.md §4 (Statuswerte).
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

/** Punkte für einen Sieg (REQ-10). */
export const PUNKTE_SIEG = 3;

/** Punkte für ein Unentschieden (REQ-10). */
export const PUNKTE_UNENTSCHIEDEN = 1;

/** Punkte für eine Niederlage (REQ-10). */
export const PUNKTE_NIEDERLAGE = 0;
