/**
 * TabellenRechner (Klassendiagramm; REQ-10 bis REQ-13; D-01).
 *
 * Berechnet die Ligatabelle jedes Mal neu aus den Mannschaften und den gewerteten Spielen.
 * Die Tabelle wird nicht gespeichert (02_datenmodell.md §5): So kann sie nie veralten, und eine
 * Ergebniskorrektur (z. B. 2:1 → 1:1) wirkt sofort auf alle Werte.
 *
 * Sortierung (REQ-12): Punkte, dann Tordifferenz, dann erzielte Tore – jeweils absteigend.
 * Gleichstand in allen drei Werten: gleicher Rang (Wettbewerbsrang 1, 1, 3) und alphabetische
 * Anzeige innerhalb der Gruppe, ohne den gemeinsamen Rang aufzulösen (D-01).
 */
import { PUNKTE_NIEDERLAGE, PUNKTE_SIEG, PUNKTE_UNENTSCHIEDEN } from './konstanten.js';
import { istGewertet } from './fachobjekte.js';
import { pruefeEndstand } from './domaenen-validierung.js';

/**
 * @typedef {object} TabellenZeile
 * @property {string} teamId
 * @property {number} rang Tabellenplatz; bei vollständigem Gleichstand teilen sich Teams den Rang.
 * @property {number} spiele SP – gewertete Spiele
 * @property {number} siege S
 * @property {number} unentschieden U
 * @property {number} niederlagen N
 * @property {number} tore T – erzielte Tore
 * @property {number} gegentore GT
 * @property {number} tordifferenz TD = T − GT
 * @property {number} punkte PKT
 */

/** Deutsche alphabetische Sortierung, z. B. „Ätna“ zwischen „Adler“ und „Bären“. */
const ALPHABETISCH = new Intl.Collator('de');

/**
 * Berechnet die Ligatabelle.
 * Nur gewertete Spiele zählen; Mannschaften ohne gewertetes Spiel erscheinen mit lauter Nullen.
 * Die übergebenen Listen werden nicht verändert.
 *
 * @param {Array<{id: string, name: string}>} mannschaften Alle Mannschaften des Turniers.
 * @param {import('./fachobjekte.js').Spiel[]} spiele Alle Spiele des Turniers.
 * @returns {TabellenZeile[]} Eine Zeile je Mannschaft in Anzeigereihenfolge.
 * @throws {TypeError} Bei doppelten Mannschafts-IDs, unbekannten Mannschaften in einem Spiel
 *   oder einem halb eingetragenen bzw. ungültigen Endstand (Programmier- bzw. Datenfehler).
 */
export function berechnen(mannschaften, spiele) {
  const zeilen = new Map();
  const namen = new Map();
  for (const mannschaft of mannschaften) {
    if (zeilen.has(mannschaft.id)) {
      throw new TypeError(`Die Mannschafts-ID „${mannschaft.id}“ kommt doppelt vor.`);
    }
    zeilen.set(mannschaft.id, leereZeile(mannschaft.id));
    namen.set(mannschaft.id, mannschaft.name);
  }

  for (const spiel of spiele) {
    pruefeSpielDaten(spiel, zeilen);
    if (istGewertet(spiel)) {
      werteAus(zeilen.get(spiel.heimTeamId), spiel.heimTore, spiel.gastTore);
      werteAus(zeilen.get(spiel.gastTeamId), spiel.gastTore, spiel.heimTore);
    }
  }

  const sortiert = [...zeilen.values()].sort(
    (a, b) =>
      vergleicheLeistung(a, b) ||
      ALPHABETISCH.compare(namen.get(a.teamId), namen.get(b.teamId)) ||
      ALPHABETISCH.compare(a.teamId, b.teamId),
  );

  // Wettbewerbsrang: gleiche Leistung → gleicher Rang wie die Zeile davor;
  // sonst Rang = Position in der Liste (dadurch werden nach 1, 1 die 2 übersprungen → 3).
  sortiert.forEach((zeile, index) => {
    const vorherige = sortiert[index - 1];
    zeile.rang = vorherige && vergleicheLeistung(vorherige, zeile) === 0 ? vorherige.rang : index + 1;
  });

  return sortiert;
}

/** Negativ, wenn a vor b steht: mehr Punkte, dann bessere Tordifferenz, dann mehr erzielte Tore. */
function vergleicheLeistung(a, b) {
  return b.punkte - a.punkte || b.tordifferenz - a.tordifferenz || b.tore - a.tore;
}

function leereZeile(teamId) {
  return {
    teamId,
    rang: 0,
    spiele: 0,
    siege: 0,
    unentschieden: 0,
    niederlagen: 0,
    tore: 0,
    gegentore: 0,
    tordifferenz: 0,
    punkte: 0,
  };
}

/** Trägt ein gewertetes Spiel aus Sicht einer Mannschaft in ihre Zeile ein. */
function werteAus(zeile, eigeneTore, gegnerTore) {
  zeile.spiele += 1;
  zeile.tore += eigeneTore;
  zeile.gegentore += gegnerTore;
  zeile.tordifferenz = zeile.tore - zeile.gegentore;

  if (eigeneTore > gegnerTore) {
    zeile.siege += 1;
    zeile.punkte += PUNKTE_SIEG;
  } else if (eigeneTore === gegnerTore) {
    zeile.unentschieden += 1;
    zeile.punkte += PUNKTE_UNENTSCHIEDEN;
  } else {
    zeile.niederlagen += 1;
    zeile.punkte += PUNKTE_NIEDERLAGE;
  }
}

/** Datenfehler früh erkennen, statt eine falsche Tabelle anzuzeigen. */
function pruefeSpielDaten(spiel, zeilen) {
  if (!zeilen.has(spiel.heimTeamId) || !zeilen.has(spiel.gastTeamId)) {
    throw new TypeError(`Spiel ${spiel.id} enthält eine unbekannte Mannschaft.`);
  }
  const heimLeer = spiel.heimTore === null;
  const gastLeer = spiel.gastTore === null;
  if (heimLeer && gastLeer) {
    return; // noch nicht gewertet – erlaubt
  }
  if (heimLeer !== gastLeer) {
    throw new TypeError(`Spiel ${spiel.id} hat einen nur halb eingetragenen Endstand.`);
  }
  try {
    pruefeEndstand(spiel.heimTore, spiel.gastTore); // dieselbe Regel wie bei der Eingabe (DRY)
  } catch {
    throw new TypeError(`Spiel ${spiel.id} hat einen ungültigen Endstand.`);
  }
}
