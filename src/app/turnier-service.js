/**
 * TurnierService – Anwendungssteuerung (ADR-01, Klassendiagramm, Komponentendiagramm; Issue #49).
 *
 * Einziger Einstiegspunkt der Oberfläche für Turnieraktionen (Fassade, 05_entwurfsprinzipien.md §5).
 * Der Service rechnet nichts selbst, sondern koordiniert:
 * - Domäne: Validierung und Fachobjekte, SpielplanGenerator, TabellenRechner
 * - Speicher: ein übergebenes Repository mit laden() und speichern(turnier) (ADR-02)
 *
 * Grundregel für jede Änderung (02_datenmodell.md §5): neuen Zustand als Kopie bauen → prüfen →
 * speichern → erst nach erfolgreichem Speichern übernehmen. Schlägt etwas fehl, bleibt der
 * bisherige Zustand unverändert und der Fehler wird an die Oberfläche weitergegeben.
 */
import { MAX_TEAMS, MIN_TEAMS, TURNIER_STATUS } from '../domain/konstanten.js';
import { FEHLER_CODE, ValidierungsFehler } from '../domain/validierungs-fehler.js';
import {
  pruefeTeamAenderung,
  pruefeTeamname,
  pruefeTurniername,
} from '../domain/domaenen-validierung.js';
import { erstelleMannschaft, erstelleTurnier, setzeEndstand } from '../domain/fachobjekte.js';
import { generieren, pruefeSpielplan } from '../domain/spielplan-generator.js';
import { berechnen } from '../domain/tabellen-rechner.js';
import { pruefeRepositoryVertrag } from '../storage/turnier-repository.js';
import { SPEICHER_FEHLER_CODE, SpeicherFehler } from '../storage/speicher-fehler.js';

/**
 * @typedef {object} Zustand
 * @property {import('../domain/fachobjekte.js').Turnier|null} turnier Kopie des aktuellen Turniers oder `null`.
 * @property {import('../domain/tabellen-rechner.js').TabellenZeile[]} tabelle Aus den Spielen neu berechnet.
 * @property {{code: string, message: string}|null} ladefehler Fehler beim Laden der gespeicherten Daten.
 * @property {{minTeams: number, maxTeams: number}} regeln Grenzen für die Anzeige, damit die Oberfläche
 *   die Fachregel nicht selbst kennen muss.
 */

export class TurnierService {
  #repository;
  /** @type {import('../domain/fachobjekte.js').Turnier|null} */
  #turnier = null;
  /** @type {Error|null} */
  #ladefehler = null;

  /**
   * Lädt beim Start das gespeicherte Turnier (REQ-14, UC-07).
   *
   * @param {import('../storage/turnier-repository.js').TurnierRepository} repository
   * @throws {TypeError} Wenn das Repository den Vertrag nicht erfüllt.
   */
  constructor(repository) {
    this.#repository = pruefeRepositoryVertrag(repository);
    this.#laden();
  }

  /**
   * Liefert eine Kopie des aktuellen Zustands samt neu berechneter Tabelle (REQ-13).
   * Änderungen an der Kopie wirken sich nicht auf den Service aus.
   *
   * @returns {Zustand}
   */
  zustandLesen() {
    const turnier = this.#turnier ? structuredClone(this.#turnier) : null;
    return {
      turnier,
      tabelle: turnier ? berechnen(turnier.mannschaften, turnier.spiele) : [],
      ladefehler: this.#ladefehler
        ? { code: this.#ladefehler.code, message: this.#ladefehler.message }
        : null,
      regeln: { minTeams: MIN_TEAMS, maxTeams: MAX_TEAMS },
    };
  }

  /**
   * Legt ein neues Turnier an (REQ-01, D-02). Zuerst wird der Name geprüft, danach das Ersetzen:
   * Ein vorhandenes Turnier – auch ein beschädigter gespeicherter Stand – wird nur ersetzt,
   * wenn `ersatzBestaetigt` ausdrücklich `true` ist.
   *
   * @param {unknown} name Turniername.
   * @param {boolean} [ersatzBestaetigt=false] Hat die Turnierleitung das Ersetzen bestätigt?
   * @returns {Zustand}
   */
  turnierAnlegen(name, ersatzBestaetigt = false) {
    const neuesTurnier = erstelleTurnier(naechsteTurnierId(this.#turnier), name);
    const ersetztVorhandenes = this.#turnier !== null || this.#ladefehler !== null;
    if (ersetztVorhandenes && ersatzBestaetigt !== true) {
      throw new ValidierungsFehler(
        FEHLER_CODE.ERSATZ_NICHT_BESTAETIGT,
        'Es ist bereits ein Turnier gespeichert. Ein neues Turnier ersetzt es – bitte bestätige das Ersetzen.',
      );
    }
    return this.#uebernehmen(neuesTurnier);
  }

  /**
   * Fügt eine Mannschaft hinzu (REQ-02, D-03, D-05). Gesperrt nach Spielplanerstellung (REQ-15).
   *
   * @param {unknown} name Mannschaftsname.
   * @returns {Zustand}
   */
  teamHinzufuegen(name) {
    const turnier = this.#aktuellesTurnier();
    pruefeTeamAenderung(turnier);
    const mannschaft = erstelleMannschaft(naechsteTeamId(turnier.mannschaften), name, turnier.mannschaften);
    return this.#uebernehmen({ ...turnier, mannschaften: [...turnier.mannschaften, mannschaft] });
  }

  /**
   * Benennt eine Mannschaft um (REQ-03, D-03). Gesperrt nach Spielplanerstellung (REQ-15).
   *
   * @param {string} teamId ID der Mannschaft; sie bleibt beim Umbenennen gleich.
   * @param {unknown} name Neuer Name.
   * @returns {Zustand}
   */
  teamUmbenennen(teamId, name) {
    const turnier = this.#aktuellesTurnier();
    pruefeTeamAenderung(turnier);
    this.#findeMannschaft(turnier, teamId);
    const neuerName = pruefeTeamname(name, turnier.mannschaften, teamId);
    const mannschaften = turnier.mannschaften.map((m) => (m.id === teamId ? { ...m, name: neuerName } : m));
    return this.#uebernehmen({ ...turnier, mannschaften });
  }

  /**
   * Entfernt eine Mannschaft (REQ-04). Gesperrt nach Spielplanerstellung (REQ-15).
   *
   * @param {string} teamId ID der Mannschaft.
   * @returns {Zustand}
   */
  teamEntfernen(teamId) {
    const turnier = this.#aktuellesTurnier();
    pruefeTeamAenderung(turnier);
    this.#findeMannschaft(turnier, teamId);
    return this.#uebernehmen({ ...turnier, mannschaften: turnier.mannschaften.filter((m) => m.id !== teamId) });
  }

  /**
   * Erzeugt den Spielplan (REQ-05 bis REQ-07, D-04) und sperrt damit die Mannschaftsliste (REQ-15).
   *
   * @returns {Zustand}
   */
  spielplanErzeugen() {
    const turnier = this.#aktuellesTurnier();
    if (turnier.status !== TURNIER_STATUS.VORBEREITUNG) {
      throw new ValidierungsFehler(FEHLER_CODE.SPIELPLAN_VORHANDEN, 'Der Spielplan wurde bereits erstellt.');
    }
    const spiele = generieren(turnier.mannschaften);
    return this.#uebernehmen({ ...turnier, status: TURNIER_STATUS.SPIELPLAN_ERSTELLT, spiele });
  }

  /**
   * Trägt einen Endstand ein oder korrigiert ihn (REQ-08, REQ-09). Die Tabelle im zurückgegebenen
   * Zustand ist bereits neu berechnet (REQ-13).
   *
   * @param {string} spielId ID des Spiels.
   * @param {unknown} heimTore Tore der Heimmannschaft.
   * @param {unknown} gastTore Tore der Gastmannschaft.
   * @returns {Zustand}
   */
  ergebnisSetzen(spielId, heimTore, gastTore) {
    const turnier = this.#aktuellesTurnier();
    if (turnier.status !== TURNIER_STATUS.SPIELPLAN_ERSTELLT) {
      throw new ValidierungsFehler(FEHLER_CODE.SPIELPLAN_FEHLT, 'Erst muss der Spielplan erstellt werden.');
    }
    const spiel = turnier.spiele.find((s) => s.id === spielId);
    if (!spiel) {
      throw new ValidierungsFehler(FEHLER_CODE.SPIEL_UNBEKANNT, 'Dieses Spiel gibt es im Spielplan nicht.');
    }
    const neuesSpiel = setzeEndstand(spiel, heimTore, gastTore);
    return this.#uebernehmen({ ...turnier, spiele: turnier.spiele.map((s) => (s.id === spielId ? neuesSpiel : s)) });
  }

  /** Speichert zuerst; nur bei Erfolg wird der neue Zustand übernommen (kein falscher Erfolg). */
  #uebernehmen(neuesTurnier) {
    this.#repository.speichern(neuesTurnier);
    this.#turnier = neuesTurnier;
    this.#ladefehler = null;
    return this.zustandLesen();
  }

  #aktuellesTurnier() {
    if (!this.#turnier) {
      throw new ValidierungsFehler(FEHLER_CODE.KEIN_TURNIER, 'Bitte lege zuerst ein Turnier an.');
    }
    return this.#turnier;
  }

  #findeMannschaft(turnier, teamId) {
    const mannschaft = turnier.mannschaften.find((m) => m.id === teamId);
    if (!mannschaft) {
      throw new ValidierungsFehler(FEHLER_CODE.MANNSCHAFT_UNBEKANNT, 'Diese Mannschaft gibt es nicht (mehr).');
    }
    return mannschaft;
  }

  /**
   * Lädt das Turnier und prüft es fachlich (02_datenmodell.md §8: der Speicher prüft nur die Struktur).
   * Beschädigte Daten werden nicht überschrieben, sondern als Ladefehler gemeldet (UC-07 A3).
   */
  #laden() {
    try {
      const turnier = this.#repository.laden();
      if (turnier) {
        pruefeFachlich(turnier);
      }
      this.#turnier = turnier;
    } catch (fehler) {
      if (!(fehler instanceof SpeicherFehler)) {
        throw fehler;
      }
      this.#turnier = null;
      this.#ladefehler = fehler;
    }
  }
}

/**
 * Fachliche Prüfung geladener Daten mit den Regeln der Domäne.
 * @throws {SpeicherFehler} `DATEN_UNGUELTIG`, wenn eine Fachregel verletzt ist.
 */
function pruefeFachlich(turnier) {
  try {
    pruefeTurniername(turnier.name);
    const bisher = [];
    for (const mannschaft of turnier.mannschaften) {
      pruefeTeamname(mannschaft.name, bisher);
      bisher.push(mannschaft);
    }
    if (turnier.mannschaften.length > MAX_TEAMS) {
      throw new Error('Mehr als 8 Mannschaften.');
    }
    if (turnier.status === TURNIER_STATUS.SPIELPLAN_ERSTELLT) {
      pruefeSpielplan(turnier.mannschaften, turnier.spiele);
    }
  } catch (fehler) {
    throw new SpeicherFehler(
      SPEICHER_FEHLER_CODE.DATEN_UNGUELTIG,
      'Die gespeicherten Turnierdaten sind fachlich fehlerhaft. Die gespeicherten Daten wurden nicht verändert.',
      { detail: fehler.message, cause: fehler },
    );
  }
}

/** Nächste Turnier-ID im Stil des Datenmodells: turnier-001, turnier-002, … */
function naechsteTurnierId(bisheriges) {
  const nummer = bisheriges ? Number(/^turnier-(\d+)$/.exec(bisheriges.id)?.[1] ?? 0) : 0;
  return `turnier-${String(nummer + 1).padStart(3, '0')}`;
}

/** Nächste Mannschafts-ID: team-1, team-2, …; höchste vorhandene Nummer + 1. */
function naechsteTeamId(mannschaften) {
  const hoechste = mannschaften.reduce((max, m) => Math.max(max, Number(/^team-(\d+)$/.exec(m.id)?.[1] ?? 0)), 0);
  return `team-${hoechste + 1}`;
}
