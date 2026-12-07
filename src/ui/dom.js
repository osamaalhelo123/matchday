/**
 * Kleine Hilfsfunktionen für die Oberfläche (Präsentationsschicht, ADR-01).
 *
 * Texte werden immer über `textContent` gesetzt, nie über `innerHTML` (Coding-Standard): Ein
 * Mannschaftsname wie „<b>Rot</b>“ erscheint so als normaler Text und kann keinen Code einschleusen.
 */

/**
 * Erzeugt ein HTML-Element.
 *
 * @param {string} tag z. B. 'div', 'button'
 * @param {{text?: string, klasse?: string, attribute?: Record<string, unknown>, bei?: Record<string, EventListener>}} [optionen]
 * @param {Array<Node|string|null|false>|Node|string} [kinder] Kindelemente oder Texte
 * @returns {HTMLElement}
 */
export function erzeuge(tag, optionen = {}, kinder = []) {
  const element = document.createElement(tag);
  const { text, klasse, attribute = {}, bei = {} } = optionen;
  if (klasse) {
    element.className = klasse;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  for (const [name, wert] of Object.entries(attribute)) {
    if (wert === false || wert === null || wert === undefined) {
      continue;
    }
    element.setAttribute(name, wert === true ? '' : String(wert));
  }
  for (const [ereignis, behandler] of Object.entries(bei)) {
    element.addEventListener(ereignis, behandler);
  }
  for (const kind of [].concat(kinder)) {
    if (kind !== null && kind !== false && kind !== undefined) {
      element.append(kind);
    }
  }
  return element;
}

/**
 * Zeigt eine Meldung in einem Meldungselement an oder blendet es aus.
 *
 * @param {HTMLElement} element Meldungsbereich (mit role="status" oder role="alert").
 * @param {string} text Meldungstext; leer blendet den Bereich aus.
 * @param {'fehler'|'erfolg'|'hinweis'} [art='fehler'] Darstellung; Farbe ist nie die einzige Information.
 */
export function zeigeMeldung(element, text, art = 'fehler') {
  element.textContent = text;
  element.dataset.art = art;
  element.hidden = !text;
}

/**
 * Führt eine Aktion aus und übersetzt erwartbare Fehler in eine Meldung.
 * Fachliche Fehler (ValidierungsFehler) und Speicherfehler haben verständliche deutsche Meldungen.
 * Andere Fehler sind Programmierfehler: Sie werden in der Konsole protokolliert und allgemein gemeldet.
 *
 * @param {() => void} aktion
 * @param {(text: string, code: string|null) => void} beiFehler Meldungstext und – falls vorhanden – Fehlercode
 * @returns {boolean} `true`, wenn die Aktion ohne Fehler durchlief.
 */
export function versuche(aktion, beiFehler) {
  try {
    aktion();
    return true;
  } catch (fehler) {
    if (fehler?.name === 'ValidierungsFehler' || fehler?.name === 'SpeicherFehler') {
      beiFehler(fehler.message, fehler.code ?? null);
    } else {
      console.error(fehler);
      beiFehler('Unerwarteter Fehler. Bitte lade die Seite neu. Deine gespeicherten Daten bleiben erhalten.', null);
    }
    return false;
  }
}
