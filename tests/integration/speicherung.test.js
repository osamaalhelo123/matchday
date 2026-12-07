// Integrationstest: Domäne und Speicher zusammen (Issue #27, REQ-14, Speicher-Anteil von TC-14).
// Ein Turnier wird mit den echten Fachfunktionen aufgebaut, gespeichert und mit einem neuen
// Adapter auf demselben Speicher wieder geladen – so wie beim Neuladen der Seite im Browser.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { erstelleMannschaft, erstelleTurnier, setzeEndstand } from '../../src/domain/fachobjekte.js';
import { generieren, pruefeSpielplan } from '../../src/domain/spielplan-generator.js';
import { berechnen } from '../../src/domain/tabellen-rechner.js';
import { TURNIER_STATUS } from '../../src/domain/konstanten.js';
import { LocalStorageAdapter } from '../../src/storage/local-storage-adapter.js';

/** Minimaler Ersatz für localStorage im Arbeitsspeicher. */
function speicherAttrappe() {
  const daten = new Map();
  return {
    getItem: (schluessel) => (daten.has(schluessel) ? daten.get(schluessel) : null),
    setItem: (schluessel, wert) => daten.set(schluessel, String(wert)),
  };
}

/** Turnier mit 5 Mannschaften, Spielplan und drei Ergebnissen – nur mit den echten Fachfunktionen. */
function baueTurnier() {
  let turnier = erstelleTurnier('turnier-001', '  Freitagscup ');
  for (const [id, name] of [['team-a', 'Team Rot'], ['team-b', 'Team Blau'], ['team-c', 'Team Grün'], ['team-d', 'Team Gelb'], ['team-e', 'Team Weiß']]) {
    turnier = { ...turnier, mannschaften: [...turnier.mannschaften, erstelleMannschaft(id, name, turnier.mannschaften)] };
  }
  const spiele = generieren(turnier.mannschaften);
  spiele[0] = setzeEndstand(spiele[0], 2, 1);
  spiele[1] = setzeEndstand(spiele[1], 0, 0);
  spiele[2] = setzeEndstand(spiele[2], 3, 1);
  return { ...turnier, status: TURNIER_STATUS.SPIELPLAN_ERSTELLT, spiele };
}

describe('Speichern und Wiederherstellen eines kompletten Turniers (REQ-14)', () => {
  test('nach dem „Neuladen“ sind Turnier, Mannschaften, Runden und Ergebnisse unverändert', () => {
    const speicher = speicherAttrappe();
    const turnier = baueTurnier();
    new LocalStorageAdapter(speicher).speichern(turnier);

    const geladen = new LocalStorageAdapter(speicher).laden();
    assert.deepEqual(geladen, turnier);
    assert.equal(geladen.name, 'Freitagscup');
    assert.equal(geladen.spiele.length, 10);
    assert.doesNotThrow(() => pruefeSpielplan(geladen.mannschaften, geladen.spiele));
  });

  test('die Tabelle aus den geladenen Daten ist identisch mit der Tabelle vor dem Speichern', () => {
    const speicher = speicherAttrappe();
    const turnier = baueTurnier();
    new LocalStorageAdapter(speicher).speichern(turnier);
    const geladen = new LocalStorageAdapter(speicher).laden();
    assert.deepEqual(berechnen(geladen.mannschaften, geladen.spiele), berechnen(turnier.mannschaften, turnier.spiele));
  });

  test('eine gespeicherte Korrektur 2:1 → 1:1 ist nach dem Neuladen wirksam, die Tabelle neu berechnet', () => {
    const speicher = speicherAttrappe();
    const turnier = baueTurnier();
    const adapter = new LocalStorageAdapter(speicher);
    adapter.speichern(turnier);

    const korrigiert = { ...turnier, spiele: turnier.spiele.map((s, i) => (i === 0 ? setzeEndstand(s, 1, 1) : s)) };
    adapter.speichern(korrigiert);

    const geladen = new LocalStorageAdapter(speicher).laden();
    assert.deepEqual([geladen.spiele[0].heimTore, geladen.spiele[0].gastTore], [1, 1]);
    const heimTeam = berechnen(geladen.mannschaften, geladen.spiele).find((z) => z.teamId === geladen.spiele[0].heimTeamId);
    assert.equal(heimTeam.unentschieden >= 1, true);
    assert.deepEqual(berechnen(geladen.mannschaften, geladen.spiele), berechnen(korrigiert.mannschaften, korrigiert.spiele));
  });
});
