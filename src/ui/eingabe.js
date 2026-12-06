/**
 * Umwandlung von Formulareingaben in Werte für den TurnierService.
 *
 * Wichtig (REQ-08): Ein leeres Feld darf nie als 0 gewertet werden. `Number('')` ergibt in
 * JavaScript 0 – deshalb wird ein leeres Feld hier ausdrücklich zu `null`. Ob der Wert gültig ist,
 * entscheidet danach allein die Domänenvalidierung (eine Regel, eine Stelle).
 */

/**
 * Liest eine Torzahl aus einem Eingabefeld.
 *
 * @param {unknown} text Inhalt des Eingabefelds.
 * @returns {number|null} Zahl, `null` bei leerer Eingabe oder `NaN` bei Text, der keine Zahl ist.
 */
export function leseTorzahl(text) {
  const bereinigt = String(text ?? '').trim();
  if (bereinigt === '') {
    return null;
  }
  if (!/^-?\d+([.,]\d+)?$/.test(bereinigt)) {
    return Number.NaN;
  }
  return Number(bereinigt.replace(',', '.'));
}
