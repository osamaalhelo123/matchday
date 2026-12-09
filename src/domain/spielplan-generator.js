/**
 * SpielplanGenerator (Klassendiagramm; REQ-05 bis REQ-07; D-04; Ablauf in 03_ablauf-spielplan.md).
 *
 * Erzeugt eine einfache Jeder-gegen-jeden-Runde: Jede Paarung kommt genau einmal vor und
 * die Spiele sind auf organisatorische Spielrunden verteilt (keine Kalendertage).
 *
 * Verfahren (Kreis- bzw. Rotationsverfahren):
 * 1. Die Mannschaften stehen in der eingegebenen Reihenfolge in einer Liste.
 *    Bei ungerader Anzahl kommt ein virtuelles Freilos ans Ende.
 * 2. In jeder Runde spielt die 1. gegen die letzte, die 2. gegen die vorletzte usw.
 *    Wer gegen das Freilos „spielt“, ist in dieser Runde spielfrei; daraus entsteht kein Spiel.
 * 3. Danach bleibt die 1. Mannschaft stehen, alle anderen rücken im Kreis eine Position weiter.
 * Bei n Teams (gerade) entstehen n − 1 Runden, bei ungerader Anzahl n Runden.
 * Für 4 Teams ergibt das genau das Beispiel aus 02_datenmodell.md §3.
 */
import { pruefeTeamanzahl } from './domaenen-validierung.js';
import { erstelleSpiel } from './fachobjekte.js';

/** Platzhalter für das virtuelle Freilos. Er wird nie als Spiel gespeichert. */
const FREILOS = null;

/**
 * Erzeugt den Spielplan für die übergebenen Mannschaften.
 * Gleiche Eingabe ergibt immer denselben Spielplan; die Eingabeliste wird nicht verändert.
 *
 * @param {Array<{id: string, name: string}>} mannschaften 4 bis 8 Mannschaften in Eingabereihenfolge.
 * @returns {import('./fachobjekte.js').Spiel[]} Alle Spiele, sortiert nach Runde; IDs `spiel-01`, `spiel-02`, …
 * @throws {import('./validierungs-fehler.js').ValidierungsFehler} `TEAMANZAHL_UNGUELTIG` bei weniger als 4
 *   oder mehr als 8 Mannschaften.
 * @throws {TypeError} Bei fehlenden oder doppelten Mannschafts-IDs (Programmierfehler).
 */
export function generieren(mannschaften) {
  pruefeTeamanzahl(mannschaften);
  pruefeEindeutigeIds(mannschaften);

  const startliste = mannschaften.map((mannschaft) => mannschaft.id);
  if (startliste.length % 2 === 1) {
    startliste.push(FREILOS);
  }

  const anzahlRunden = startliste.length - 1;
  const paarungenJeRunde = startliste.length / 2;
  const spiele = [];
  let kreis = startliste;

  for (let runde = 1; runde <= anzahlRunden; runde += 1) {
    for (let platz = 0; platz < paarungenJeRunde; platz += 1) {
      const heimTeamId = kreis[platz];
      const gastTeamId = kreis[kreis.length - 1 - platz];
      if (heimTeamId !== FREILOS && gastTeamId !== FREILOS) {
        spiele.push(erstelleSpiel(spielId(spiele.length + 1), runde, heimTeamId, gastTeamId));
      }
    }
    kreis = rotiere(kreis);
  }

  // Schritt „Paarungen korrekt?“ aus dem Aktivitätsdiagramm: Bei einem Fehler wird abgebrochen.
  pruefeSpielplan(mannschaften, spiele);
  return spiele;
}

/**
 * Prüft, ob ein Spielplan zu den Mannschaften passt (Schritt „Paarungen korrekt?“ in 03_ablauf-spielplan.md).
 * Geprüft wird: richtige Anzahl Spiele und Runden, nur bekannte Mannschaften, keine Mannschaft gegen sich
 * selbst, jede Paarung genau einmal, je Runde gleich viele Spiele und keine Mannschaft doppelt in einer Runde.
 *
 * @param {Array<{id: string}>} mannschaften Mannschaften des Turniers.
 * @param {import('./fachobjekte.js').Spiel[]} spiele Zu prüfender Spielplan.
 * @throws {Error} Mit Beschreibung des ersten gefundenen Fehlers.
 */
export function pruefeSpielplan(mannschaften, spiele) {
  const teamIds = new Set(mannschaften.map((mannschaft) => mannschaft.id));
  const anzahlTeams = teamIds.size;
  const erwarteteSpiele = (anzahlTeams * (anzahlTeams - 1)) / 2;
  const erwarteteRunden = anzahlTeams % 2 === 0 ? anzahlTeams - 1 : anzahlTeams;
  const spieleJeRunde = Math.floor(anzahlTeams / 2);

  if (spiele.length !== erwarteteSpiele) {
    throw new Error(`Spielplan fehlerhaft: ${spiele.length} statt ${erwarteteSpiele} Spiele.`);
  }

  const paarungen = new Set();
  const teamsJeRunde = new Map();
  for (const spiel of spiele) {
    const { heimTeamId, gastTeamId, runde } = spiel;
    if (!teamIds.has(heimTeamId) || !teamIds.has(gastTeamId)) {
      throw new Error(`Spielplan fehlerhaft: ${spiel.id} enthält eine unbekannte Mannschaft.`);
    }
    if (heimTeamId === gastTeamId) {
      throw new Error(`Spielplan fehlerhaft: In ${spiel.id} spielt eine Mannschaft gegen sich selbst.`);
    }
    if (!Number.isInteger(runde) || runde < 1 || runde > erwarteteRunden) {
      throw new Error(`Spielplan fehlerhaft: ${spiel.id} hat die ungültige Runde ${runde}.`);
    }

    const paarung = [heimTeamId, gastTeamId].sort().join('|');
    if (paarungen.has(paarung)) {
      throw new Error(`Spielplan fehlerhaft: Die Paarung in ${spiel.id} kommt doppelt vor.`);
    }
    paarungen.add(paarung);

    const teamsDieserRunde = teamsJeRunde.get(runde) ?? new Set();
    if (teamsDieserRunde.has(heimTeamId) || teamsDieserRunde.has(gastTeamId)) {
      throw new Error(`Spielplan fehlerhaft: In Runde ${runde} spielt eine Mannschaft mehrfach.`);
    }
    teamsDieserRunde.add(heimTeamId).add(gastTeamId);
    teamsJeRunde.set(runde, teamsDieserRunde);
  }

  for (let runde = 1; runde <= erwarteteRunden; runde += 1) {
    const anzahl = (teamsJeRunde.get(runde)?.size ?? 0) / 2;
    if (anzahl !== spieleJeRunde) {
      throw new Error(`Spielplan fehlerhaft: Runde ${runde} hat ${anzahl} statt ${spieleJeRunde} Spiele.`);
    }
  }
}

/** Erste Position bleibt fest; die letzte rückt an Position 2, alle anderen eine Position nach hinten. */
function rotiere(kreis) {
  const [fest, ...rest] = kreis;
  return [fest, rest[rest.length - 1], ...rest.slice(0, -1)];
}

/** Fortlaufende Spiel-ID wie im Datenmodell: spiel-01, spiel-02, … (höchstens 28 Spiele bei 8 Teams). */
function spielId(nummer) {
  return `spiel-${String(nummer).padStart(2, '0')}`;
}

function pruefeEindeutigeIds(mannschaften) {
  const ids = new Set();
  for (const mannschaft of mannschaften) {
    if (typeof mannschaft?.id !== 'string' || mannschaft.id.trim() === '') {
      throw new TypeError('Jede Mannschaft braucht eine nicht leere ID.');
    }
    if (ids.has(mannschaft.id)) {
      throw new TypeError(`Die Mannschafts-ID „${mannschaft.id}“ kommt doppelt vor.`);
    }
    ids.add(mannschaft.id);
  }
}
