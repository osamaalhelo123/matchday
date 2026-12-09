/**
 * Strukturprüfung für gespeicherte Turnierdaten (02_datenmodell.md §4, Schema-Version 1).
 *
 * Geprüft wird nur, ob die Daten die vereinbarte Form haben: richtige Felder und Datentypen,
 * gültige Verweise und Anzahlen. So landen keine kaputten Daten im Speicher, und beschädigte
 * Daten werden beim Laden erkannt, bevor die App mit ihnen rechnet.
 *
 * Fachliche Feinregeln (z. B. doppelte Namen ohne Groß-/Kleinschreibung, jede Paarung genau einmal)
 * prüft die Domäne. Laut Komponentendiagramm hängt der Speicher nicht von den Fachregeln ab;
 * genutzt werden nur die gemeinsamen Konstanten des Datenmodells.
 */
import { MAX_TEAMS, TURNIER_STATUS } from '../domain/konstanten.js';

const GUELTIGE_STATUS = new Set(Object.values(TURNIER_STATUS));

/**
 * Sucht den ersten Strukturfehler in einem Turnier.
 *
 * @param {unknown} turnier Zu prüfende Daten.
 * @returns {string|null} Beschreibung des ersten gefundenen Fehlers oder `null`, wenn alles passt.
 */
export function findeStrukturfehler(turnier) {
  if (!istObjekt(turnier)) {
    return 'Turnier fehlt oder ist kein Objekt.';
  }
  if (!istNichtLeererText(turnier.id)) {
    return 'turnier.id fehlt.';
  }
  if (!istNichtLeererText(turnier.name)) {
    return 'turnier.name ist leer.';
  }
  if (!GUELTIGE_STATUS.has(turnier.status)) {
    return `turnier.status „${turnier.status}“ ist unbekannt.`;
  }
  if (!Array.isArray(turnier.mannschaften) || !Array.isArray(turnier.spiele)) {
    return 'turnier.mannschaften oder turnier.spiele ist keine Liste.';
  }

  const fehlerMannschaften = pruefeMannschaften(turnier.mannschaften);
  if (fehlerMannschaften) {
    return fehlerMannschaften;
  }
  const teamIds = new Set(turnier.mannschaften.map((mannschaft) => mannschaft.id));

  const fehlerSpiele = pruefeSpiele(turnier.spiele, teamIds);
  if (fehlerSpiele) {
    return fehlerSpiele;
  }

  const anzahlTeams = turnier.mannschaften.length;
  if (turnier.status === TURNIER_STATUS.VORBEREITUNG && turnier.spiele.length > 0) {
    return 'In der Vorbereitung darf es noch keine Spiele geben.';
  }
  if (turnier.status === TURNIER_STATUS.SPIELPLAN_ERSTELLT) {
    const erwartet = (anzahlTeams * (anzahlTeams - 1)) / 2;
    if (anzahlTeams < 2 || turnier.spiele.length !== erwartet) {
      return `Nach der Spielplanerstellung werden ${erwartet} Spiele erwartet, gefunden: ${turnier.spiele.length}.`;
    }
  }
  return null;
}

function pruefeMannschaften(mannschaften) {
  if (mannschaften.length > MAX_TEAMS) {
    return `Es sind ${mannschaften.length} Mannschaften gespeichert, erlaubt sind höchstens ${MAX_TEAMS}.`;
  }
  const ids = new Set();
  for (const [index, mannschaft] of mannschaften.entries()) {
    if (!istObjekt(mannschaft) || !istNichtLeererText(mannschaft.id) || !istNichtLeererText(mannschaft.name)) {
      return `mannschaften[${index}] braucht eine ID und einen nicht leeren Namen.`;
    }
    if (ids.has(mannschaft.id)) {
      return `Die Mannschafts-ID „${mannschaft.id}“ kommt doppelt vor.`;
    }
    ids.add(mannschaft.id);
  }
  return null;
}

function pruefeSpiele(spiele, teamIds) {
  const ids = new Set();
  for (const [index, spiel] of spiele.entries()) {
    if (!istObjekt(spiel) || !istNichtLeererText(spiel.id)) {
      return `spiele[${index}] braucht eine ID.`;
    }
    if (ids.has(spiel.id)) {
      return `Die Spiel-ID „${spiel.id}“ kommt doppelt vor.`;
    }
    ids.add(spiel.id);
    if (!Number.isSafeInteger(spiel.runde) || spiel.runde < 1) {
      return `${spiel.id}: Die Runde muss eine ganze Zahl ab 1 sein.`;
    }
    if (!teamIds.has(spiel.heimTeamId) || !teamIds.has(spiel.gastTeamId)) {
      return `${spiel.id}: verweist auf eine unbekannte Mannschaft.`;
    }
    if (spiel.heimTeamId === spiel.gastTeamId) {
      return `${spiel.id}: Heim- und Gastmannschaft sind gleich.`;
    }
    const beideLeer = spiel.heimTore === null && spiel.gastTore === null;
    const beideGueltig = istTorzahl(spiel.heimTore) && istTorzahl(spiel.gastTore);
    if (!beideLeer && !beideGueltig) {
      return `${spiel.id}: Tore müssen beide leer (null) oder beide ganze Zahlen ab 0 sein.`;
    }
  }
  return null;
}

function istObjekt(wert) {
  return typeof wert === 'object' && wert !== null && !Array.isArray(wert);
}

function istNichtLeererText(wert) {
  return typeof wert === 'string' && wert.trim() !== '';
}

function istTorzahl(wert) {
  return Number.isSafeInteger(wert) && wert >= 0;
}
