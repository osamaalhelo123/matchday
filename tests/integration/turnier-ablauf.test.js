// Integrationstest: TurnierService mit echtem LocalStorageAdapter (Issue #34).
// Geprüft wird das Zusammenspiel Anwendungssteuerung → Domäne → Speicher ohne Oberfläche.
// Als Browser-Speicher dient eine Attrappe im Arbeitsspeicher; ein „Neuladen der Seite“ ist
// ein neuer Service mit neuem Adapter auf derselben Attrappe.
// Abgedeckt: TC-01 bis TC-15 (Service- und Speicheranteil), TC-17 (nur lokale Speicherung).
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { TurnierService } from '../../src/app/turnier-service.js';
import { FEHLER_CODE } from '../../src/domain/validierungs-fehler.js';
import { LocalStorageAdapter, SPEICHER_SCHLUESSEL } from '../../src/storage/local-storage-adapter.js';

/** Browser-Speicher im Arbeitsspeicher; `sperren()` lässt jedes Schreiben scheitern (Speicher voll). */
function speicherAttrappe(start = {}) {
  const daten = new Map(Object.entries(start));
  let gesperrt = false;
  return {
    getItem: (schluessel) => (daten.has(schluessel) ? daten.get(schluessel) : null),
    setItem(schluessel, wert) {
      if (gesperrt) {
        throw new Error('QuotaExceededError');
      }
      daten.set(schluessel, String(wert));
    },
    sperren: () => {
      gesperrt = true;
    },
    roh: () => daten.get(SPEICHER_SCHLUESSEL) ?? null,
    schluessel: () => [...daten.keys()],
  };
}

/** Simuliert das Neuladen der Seite: neuer Adapter, neuer Service, derselbe Speicher. */
function neuLaden(speicher) {
  return new TurnierService(new LocalStorageAdapter(speicher));
}

function fehler(code) {
  return { name: 'ValidierungsFehler', code };
}

const TEAMS = ['Team Rot', 'Team Blau', 'Team Grün', 'Team Gelb', 'Team Weiß'];

// Endstände je Paarung (erstgenanntes Team zuerst). Ergibt zwei Punktgleichstände,
// die über die Tordifferenz aufgelöst werden: Rot/Gelb je 7 Punkte, Blau/Grün je 5 Punkte.
const ERGEBNISSE = [
  ['Team Rot', 'Team Blau', 2, 0], ['Team Rot', 'Team Grün', 1, 1], ['Team Rot', 'Team Gelb', 0, 1],
  ['Team Rot', 'Team Weiß', 3, 0], ['Team Blau', 'Team Grün', 4, 0], ['Team Blau', 'Team Gelb', 1, 1],
  ['Team Blau', 'Team Weiß', 2, 2], ['Team Grün', 'Team Gelb', 2, 1], ['Team Grün', 'Team Weiß', 0, 0],
  ['Team Gelb', 'Team Weiß', 1, 0],
];

/** Liefert Spiel-ID und Tore in Heim/Gast-Reihenfolge des erzeugten Spielplans. */
function spielFuer(turnier, nameA, nameB, toreA, toreB) {
  const id = (name) => turnier.mannschaften.find((m) => m.name === name).id;
  const [a, b] = [id(nameA), id(nameB)];
  const spiel = turnier.spiele.find((s) => (s.heimTeamId === a && s.gastTeamId === b) || (s.heimTeamId === b && s.gastTeamId === a));
  return spiel.heimTeamId === a ? [spiel.id, toreA, toreB] : [spiel.id, toreB, toreA];
}

/** Baut über den Service ein Turnier mit fünf Mannschaften und Spielplan auf. */
function turnierMitSpielplan(speicher) {
  const service = neuLaden(speicher);
  service.turnierAnlegen('  Freitagscup ');
  for (const name of TEAMS) {
    service.teamHinzufuegen(name);
  }
  service.spielplanErzeugen();
  return service;
}

describe('Gesamtablauf über Service und Speicher (TC-01 bis TC-15)', () => {
  test('Turnier mit 5 Mannschaften: Namen, Duplikat, Spielplan, Ergebnisse, Korrektur, Tabelle, Neuladen', () => {
    const speicher = speicherAttrappe();
    const service = neuLaden(speicher);
    assert.equal(service.zustandLesen().turnier, null);

    service.turnierAnlegen('  Freitagscup ');
    for (const name of TEAMS) {
      service.teamHinzufuegen(name);
    }
    assert.throws(() => service.teamHinzufuegen('  team rot '), fehler(FEHLER_CODE.TEAMNAME_DOPPELT));
    assert.throws(() => service.teamHinzufuegen('   '), fehler(FEHLER_CODE.TEAMNAME_LEER));

    let zustand = service.spielplanErzeugen();
    assert.equal(zustand.turnier.name, 'Freitagscup');
    assert.deepEqual(zustand.turnier.mannschaften.map((m) => m.id), ['team-1', 'team-2', 'team-3', 'team-4', 'team-5']);
    assert.equal(zustand.turnier.spiele.length, 10);
    assert.equal(new Set(zustand.turnier.spiele.map((s) => s.runde)).size, 5);
    assert.throws(() => service.teamHinzufuegen('Team Lila'), fehler(FEHLER_CODE.TEAMS_GESPERRT));

    // Erst falsch eingeben (Rot gewinnt gegen Gelb), dann korrigieren.
    service.ergebnisSetzen(...spielFuer(zustand.turnier, 'Team Rot', 'Team Gelb', 2, 0));
    for (const [a, b, ta, tb] of ERGEBNISSE) {
      zustand = service.ergebnisSetzen(...spielFuer(zustand.turnier, a, b, ta, tb));
    }
    assert.ok(zustand.turnier.spiele.every((s) => s.heimTore !== null && s.gastTore !== null));

    const name = (teamId) => zustand.turnier.mannschaften.find((m) => m.id === teamId).name;
    const zeile = (teamName) => {
      const z = zustand.tabelle.find((t) => name(t.teamId) === teamName);
      return [z.rang, z.spiele, z.siege, z.unentschieden, z.niederlagen, z.tore, z.gegentore, z.tordifferenz, z.punkte];
    };
    assert.deepEqual(zustand.tabelle.map((t) => name(t.teamId)), ['Team Rot', 'Team Gelb', 'Team Blau', 'Team Grün', 'Team Weiß']);
    assert.deepEqual(zeile('Team Rot'), [1, 4, 2, 1, 1, 6, 2, 4, 7]);
    assert.deepEqual(zeile('Team Gelb'), [2, 4, 2, 1, 1, 4, 3, 1, 7]);
    assert.deepEqual(zeile('Team Blau'), [3, 4, 1, 2, 1, 7, 5, 2, 5]);
    assert.deepEqual(zeile('Team Grün'), [4, 4, 1, 2, 1, 3, 6, -3, 5]);
    assert.deepEqual(zeile('Team Weiß'), [5, 4, 0, 2, 2, 2, 6, -4, 2]);

    // Neuladen: identischer Zustand (Turnier und Tabelle), kein Ladefehler.
    const nachNeuladen = neuLaden(speicher).zustandLesen();
    assert.deepEqual(nachNeuladen, zustand);
    assert.equal(nachNeuladen.ladefehler, null);
  });

  test('gespeichert wird genau ein Eintrag unter matchday.turnier.v1 im Format { schemaVersion: 1, turnier } (TC-14, TC-17)', () => {
    const speicher = speicherAttrappe();
    turnierMitSpielplan(speicher);
    assert.deepEqual(speicher.schluessel(), [SPEICHER_SCHLUESSEL]);
    const daten = JSON.parse(speicher.roh());
    assert.equal(daten.schemaVersion, 1);
    assert.equal(daten.turnier.id, 'turnier-001');
    assert.equal(daten.turnier.status, 'spielplan_erstellt');
  });

  test('Ersetzen: ohne Bestätigung bleibt alles samt Spielrunden und Ergebnis, mit Bestätigung turnier-002 (D-02, TC-01, AK-09-05)', () => {
    const speicher = speicherAttrappe();
    const service = turnierMitSpielplan(speicher);
    const vorher = service.ergebnisSetzen(service.zustandLesen().turnier.spiele[0].id, 2, 1);
    assert.throws(() => service.turnierAnlegen('Hallencup'), fehler(FEHLER_CODE.ERSATZ_NICHT_BESTAETIGT));
    assert.deepEqual(service.zustandLesen(), vorher);
    assert.deepEqual(neuLaden(speicher).zustandLesen(), vorher);

    service.turnierAnlegen('Hallencup', true);
    const geladen = neuLaden(speicher).zustandLesen().turnier;
    assert.deepEqual([geladen.id, geladen.name, geladen.status, geladen.mannschaften.length, geladen.spiele.length],
      ['turnier-002', 'Hallencup', 'vorbereitung', 0, 0]);
  });
});

describe('Speicherfehler beim Schreiben (TC-14, REQ-14)', () => {
  test('Speicher voll: Ergebnis wird abgewiesen, Service und gespeicherter Stand bleiben gleich', () => {
    const speicher = speicherAttrappe();
    const service = turnierMitSpielplan(speicher);
    const vorher = service.zustandLesen();
    const rohVorher = speicher.roh();

    speicher.sperren();
    const spielId = vorher.turnier.spiele[0].id;
    assert.throws(() => service.ergebnisSetzen(spielId, 3, 0), { name: 'SpeicherFehler', code: 'SPEICHERN_FEHLGESCHLAGEN' });
    assert.deepEqual(service.zustandLesen(), vorher);
    assert.equal(speicher.roh(), rohVorher);
    assert.deepEqual(neuLaden(speicher).zustandLesen(), vorher);
  });
});

describe('Beschädigte oder fremde Daten im Speicher (UC-07 A3)', () => {
  const faelle = [
    ['unlesbares JSON', '{kaputt', 'DATEN_UNLESBAR'],
    ['unbekannte Schema-Version', JSON.stringify({ schemaVersion: 2, turnier: {} }), 'SCHEMA_UNBEKANNT'],
    ['falsche Struktur', JSON.stringify({ schemaVersion: 1, turnier: { id: 'turnier-001' } }), 'DATEN_UNGUELTIG'],
    ['doppelte Teamnamen (fachlich falsch)', JSON.stringify({
      schemaVersion: 1,
      turnier: { id: 'turnier-001', name: 'Cup', status: 'vorbereitung', spiele: [],
        mannschaften: [{ id: 'team-1', name: 'Team Rot' }, { id: 'team-2', name: 'TEAM ROT' }] },
    }), 'DATEN_UNGUELTIG'],
  ];

  for (const [beschreibung, roh, code] of faelle) {
    test(`${beschreibung} → Ladefehler ${code}; Daten bleiben bis zum bestätigten Ersetzen unverändert`, () => {
      const speicher = speicherAttrappe({ [SPEICHER_SCHLUESSEL]: roh });
      const service = neuLaden(speicher);
      const zustand = service.zustandLesen();
      assert.equal(zustand.turnier, null);
      assert.equal(zustand.ladefehler.code, code);

      assert.throws(() => service.turnierAnlegen('Neu'), fehler(FEHLER_CODE.ERSATZ_NICHT_BESTAETIGT));
      assert.equal(speicher.roh(), roh);

      assert.equal(service.turnierAnlegen('Neu', true).ladefehler, null);
      const geladen = neuLaden(speicher).zustandLesen();
      assert.equal(geladen.ladefehler, null);
      assert.equal(geladen.turnier.name, 'Neu');
    });
  }
});
