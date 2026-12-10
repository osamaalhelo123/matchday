/**
 * Vertrag TurnierRepository (Klassendiagramm „<<interface>>“, ADR-02, 05_entwurfsprinzipien.md §4).
 *
 * JavaScript kennt keine Interfaces. Der Vertrag wird deshalb hier beschrieben und kann mit
 * `pruefeRepositoryVertrag` geprüft werden. Der TurnierService (#49) hängt nur von diesem Vertrag ab,
 * nicht von `localStorage`. In Tests kann so ein Test-Speicher übergeben werden.
 *
 * @typedef {object} TurnierRepository
 * @property {() => (import('../domain/fachobjekte.js').Turnier|null)} laden
 *   Liefert das gespeicherte Turnier oder `null`, wenn noch keins gespeichert ist.
 *   Wirft einen `SpeicherFehler`, wenn die Daten nicht gelesen werden können.
 * @property {(turnier: import('../domain/fachobjekte.js').Turnier) => void} speichern
 *   Ersetzt das gespeicherte Turnier. Kehrt nur bei Erfolg normal zurück, sonst `SpeicherFehler`.
 */

/**
 * Prüft, ob ein Objekt den Repository-Vertrag erfüllt.
 *
 * @param {unknown} repository
 * @returns {TurnierRepository} Dasselbe Objekt, damit es direkt weiterverwendet werden kann.
 * @throws {TypeError} Wenn `laden` oder `speichern` fehlt (Programmierfehler).
 */
export function pruefeRepositoryVertrag(repository) {
  if (typeof repository?.laden !== 'function' || typeof repository?.speichern !== 'function') {
    throw new TypeError('Das Repository braucht die Methoden laden() und speichern(turnier).');
  }
  return repository;
}
