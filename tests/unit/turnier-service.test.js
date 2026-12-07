// Unit-Tests für src/app/turnier-service.js (Issue #49).
// Geprüft wird der Service-Anteil der geplanten Testfälle TC-01 bis TC-05, TC-09, TC-13 bis TC-15.
// Das Repository ist eine einfache Attrappe; so lassen sich Speicher- und Ladefehler nachstellen.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { TurnierService } from '../../src/app/turnier-service.js';
import { FEHLER_CODE } from '../../src/domain/validierungs-fehler.js';
import { SPEICHER_FEHLER_CODE, SpeicherFehler } from '../../src/storage/speicher-fehler.js';

/** Repository-Attrappe: hält das zuletzt gespeicherte Turnier als JSON-Text. */
function repository({ start = null, ladefehler = null } = {}) {
  return {
    json: start ? JSON.stringify(start) : null,
    speicherfehler: false,
    anzahlSpeichern: 0,
    laden() {
      if (ladefehler) {
        throw ladefehler;
      }
      return this.json ? JSON.parse(this.json) : null;
    },
    speichern(turnier) {
      if (this.speicherfehler) {
        throw new SpeicherFehler(SPEICHER_FEHLER_CODE.SPEICHERN_FEHLGESCHLAGEN, 'Speichern fehlgeschlagen.');
      }
      this.anzahlSpeichern += 1;
      this.json = JSON.stringify(turnier);
    },
    gespeichert() {
      return this.json ? JSON.parse(this.json) : null;
    },
  };
}

function fehler(code) {
  return { name: 'ValidierungsFehler', code };
}

/** Service mit Turnier „Freitagscup“ und den angegebenen Mannschaften. */
function serviceMit(...namen) {
  const repo = repository();
  const service = new TurnierService(repo);
  service.turnierAnlegen('Freitagscup');
  for (const name of namen) {
    service.teamHinzufuegen(name);
  }
  return { service, repo };
}

describe('Start und Zustand (REQ-14, UC-07)', () => {
  test('ohne gespeichertes Turnier: kein Turnier, leere Tabelle, kein Ladefehler', () => {
    assert.deepEqual(new TurnierService(repository()).zustandLesen(), {
      turnier: null, tabelle: [], ladefehler: null, regeln: { minTeams: 4, maxTeams: 8 },
    });
  });

  test('ein gespeichertes Turnier wird beim Start geladen', () => {
    const { repo } = serviceMit('Team Rot');
    const neu = new TurnierService(repository({ start: repo.gespeichert() }));
    assert.equal(neu.zustandLesen().turnier.name, 'Freitagscup');
    assert.equal(neu.zustandLesen().turnier.mannschaften[0].name, 'Team Rot');
  });

  test('ein Objekt ohne laden/speichern wird als Repository abgelehnt', () => {
    assert.throws(() => new TurnierService({}), TypeError);
  });

  test('zustandLesen liefert eine Kopie: Änderungen daran wirken nicht auf den Service', () => {
    const { service } = serviceMit('Team Rot');
    service.zustandLesen().turnier.mannschaften.pop();
    assert.equal(service.zustandLesen().turnier.mannschaften.length, 1);
  });
});

describe('Turnier anlegen und ersetzen (REQ-01, D-02, TC-01)', () => {
  test('„  Freitagscup “ wird als turnier-001 „Freitagscup“ in Vorbereitung angelegt und gespeichert', () => {
    const repo = repository();
    const zustand = new TurnierService(repo).turnierAnlegen('  Freitagscup ');
    assert.deepEqual(
      [zustand.turnier.id, zustand.turnier.name, zustand.turnier.status],
      ['turnier-001', 'Freitagscup', 'vorbereitung'],
    );
    assert.equal(repo.gespeichert().name, 'Freitagscup');
  });

  test('leerer Name wird abgewiesen', () => {
    assert.throws(() => new TurnierService(repository()).turnierAnlegen('   '), fehler(FEHLER_CODE.TURNIERNAME_LEER));
  });

  test('leerer Name bei vorhandenem Turnier: erst die Namensmeldung, keine Ersetzen-Frage', () => {
    const { service } = serviceMit('Team Rot');
    assert.throws(() => service.turnierAnlegen('  '), fehler(FEHLER_CODE.TURNIERNAME_LEER));
  });

  test('„Hallencup“ ohne Bestätigung: Meldung, „Freitagscup“ bleibt im Service und im Speicher', () => {
    const { service, repo } = serviceMit('Team Rot');
    assert.throws(() => service.turnierAnlegen('Hallencup'), fehler(FEHLER_CODE.ERSATZ_NICHT_BESTAETIGT));
    assert.equal(service.zustandLesen().turnier.name, 'Freitagscup');
    assert.equal(repo.gespeichert().name, 'Freitagscup');
  });

  test('„Hallencup“ mit Bestätigung ersetzt das Turnier (turnier-002, ohne Mannschaften)', () => {
    const { service, repo } = serviceMit('Team Rot');
    const zustand = service.turnierAnlegen('Hallencup', true);
    assert.deepEqual([zustand.turnier.id, zustand.turnier.name, zustand.turnier.mannschaften.length], ['turnier-002', 'Hallencup', 0]);
    assert.equal(repo.gespeichert().name, 'Hallencup');
  });

  test('bestätigtes Ersetzen mit Speicherfehler: „Freitagscup“ bleibt erhalten', () => {
    const { service, repo } = serviceMit('Team Rot');
    repo.speicherfehler = true;
    assert.throws(() => service.turnierAnlegen('Hallencup', true), { name: 'SpeicherFehler' });
    assert.equal(service.zustandLesen().turnier.name, 'Freitagscup');
  });
});

describe('Mannschaften verwalten (REQ-02 bis REQ-04, D-03, D-05, TC-02 bis TC-04)', () => {
  test('Mannschaften erhalten die IDs team-1, team-2, … und bereinigte Namen', () => {
    const { service } = serviceMit('  Team Rot  ', 'Team Blau');
    assert.deepEqual(service.zustandLesen().turnier.mannschaften, [
      { id: 'team-1', name: 'Team Rot' },
      { id: 'team-2', name: 'Team Blau' },
    ]);
  });

  test('„team rot“ nach „Team Rot“ wird abgewiesen und nichts gespeichert', () => {
    const { service, repo } = serviceMit('Team Rot');
    const vorher = repo.anzahlSpeichern;
    assert.throws(() => service.teamHinzufuegen('team rot'), fehler(FEHLER_CODE.TEAMNAME_DOPPELT));
    assert.equal(repo.anzahlSpeichern, vorher);
  });

  test('die neunte Mannschaft wird schon beim Hinzufügen abgelehnt (D-05)', () => {
    const { service } = serviceMit('A', 'B', 'C', 'D', 'E', 'F', 'G', 'H');
    assert.throws(() => service.teamHinzufuegen('I'), fehler(FEHLER_CODE.TEAMANZAHL_MAXIMUM));
    assert.equal(service.zustandLesen().turnier.mannschaften.length, 8);
  });

  test('ohne Turnier kann keine Mannschaft hinzugefügt werden', () => {
    assert.throws(() => new TurnierService(repository()).teamHinzufuegen('Team Rot'), fehler(FEHLER_CODE.KEIN_TURNIER));
  });

  test('Umbenennen: „Team Rot“ → „  Team Grün “; die ID bleibt gleich (TC-03)', () => {
    const { service } = serviceMit('Team Rot', 'Team Blau');
    const zustand = service.teamUmbenennen('team-1', '  Team Grün ');
    assert.deepEqual(zustand.turnier.mannschaften[0], { id: 'team-1', name: 'Team Grün' });
  });

  test('Umbenennen in den Namen einer anderen Mannschaft wird abgewiesen, eigene Schreibweise geht', () => {
    const { service } = serviceMit('Team Rot', 'Team Blau');
    assert.throws(() => service.teamUmbenennen('team-1', 'team blau'), fehler(FEHLER_CODE.TEAMNAME_DOPPELT));
    assert.equal(service.teamUmbenennen('team-1', 'TEAM ROT').turnier.mannschaften[0].name, 'TEAM ROT');
  });

  test('Entfernen vor dem Spielplan (TC-04); unbekannte Mannschaft wird gemeldet', () => {
    const { service } = serviceMit('Team Rot', 'Team Blau');
    assert.deepEqual(service.teamEntfernen('team-1').turnier.mannschaften.map((m) => m.name), ['Team Blau']);
    assert.throws(() => service.teamEntfernen('team-1'), fehler(FEHLER_CODE.MANNSCHAFT_UNBEKANNT));
  });
});

describe('Spielplan erzeugen und Teamsperre (REQ-05 bis REQ-07, REQ-15, TC-05, TC-15)', () => {
  test('mit 3 Mannschaften: Meldung, kein Spielplan, Status bleibt Vorbereitung', () => {
    const { service } = serviceMit('A', 'B', 'C');
    assert.throws(() => service.spielplanErzeugen(), fehler(FEHLER_CODE.TEAMANZAHL_UNGUELTIG));
    assert.equal(service.zustandLesen().turnier.status, 'vorbereitung');
  });

  test('mit 4 Mannschaften: 6 Spiele in 3 Runden, Status „spielplan_erstellt“, gespeichert', () => {
    const { service, repo } = serviceMit('A', 'B', 'C', 'D');
    const zustand = service.spielplanErzeugen();
    assert.equal(zustand.turnier.status, 'spielplan_erstellt');
    assert.equal(zustand.turnier.spiele.length, 6);
    assert.equal(new Set(zustand.turnier.spiele.map((s) => s.runde)).size, 3);
    assert.equal(repo.gespeichert().spiele.length, 6);
  });

  test('ein zweiter Spielplan wird nicht erzeugt', () => {
    const { service } = serviceMit('A', 'B', 'C', 'D');
    service.spielplanErzeugen();
    assert.throws(() => service.spielplanErzeugen(), fehler(FEHLER_CODE.SPIELPLAN_VORHANDEN));
  });

  test('nach dem Spielplan sind Hinzufügen, Umbenennen und Entfernen gesperrt; Daten unverändert', () => {
    const { service } = serviceMit('A', 'B', 'C', 'D');
    const vorher = service.spielplanErzeugen().turnier;
    assert.throws(() => service.teamHinzufuegen('E'), fehler(FEHLER_CODE.TEAMS_GESPERRT));
    assert.throws(() => service.teamUmbenennen('team-1', 'Neu'), fehler(FEHLER_CODE.TEAMS_GESPERRT));
    assert.throws(() => service.teamEntfernen('team-1'), fehler(FEHLER_CODE.TEAMS_GESPERRT));
    assert.deepEqual(service.zustandLesen().turnier, vorher);
  });
});

describe('Ergebnisse und Tabelle (REQ-08 bis REQ-13, TC-08, TC-09, TC-13)', () => {
  function mitSpielplan() {
    const { service, repo } = serviceMit('A', 'B', 'C', 'D');
    service.spielplanErzeugen();
    return { service, repo };
  }

  test('vor dem Spielplan kann kein Ergebnis eingetragen werden', () => {
    const { service } = serviceMit('A', 'B', 'C', 'D');
    assert.throws(() => service.ergebnisSetzen('spiel-01', 1, 0), fehler(FEHLER_CODE.SPIELPLAN_FEHLT));
  });

  test('2:1 wird gespeichert und die Tabelle sofort neu berechnet', () => {
    const { service, repo } = mitSpielplan();
    const zustand = service.ergebnisSetzen('spiel-01', 2, 1);
    const spiel = zustand.turnier.spiele[0];
    assert.deepEqual([spiel.heimTore, spiel.gastTore], [2, 1]);
    assert.equal(zustand.tabelle.find((z) => z.teamId === spiel.heimTeamId).punkte, 3);
    assert.equal(repo.gespeichert().spiele[0].heimTore, 2);
  });

  test('Korrektur 2:1 → 1:1 berechnet die Tabelle vollständig neu (TC-09)', () => {
    const { service } = mitSpielplan();
    service.ergebnisSetzen('spiel-01', 2, 1);
    const zustand = service.ergebnisSetzen('spiel-01', 1, 1);
    const heim = zustand.tabelle.find((z) => z.teamId === zustand.turnier.spiele[0].heimTeamId);
    assert.deepEqual([heim.siege, heim.unentschieden, heim.punkte], [0, 1, 1]);
  });

  test('ungültige Tore (leer, −1, 1,5) werden abgewiesen; der alte Stand bleibt', () => {
    const { service } = mitSpielplan();
    service.ergebnisSetzen('spiel-01', 2, 1);
    for (const [h, g] of [[null, 1], [-1, 2], [1.5, 0]]) {
      assert.throws(() => service.ergebnisSetzen('spiel-01', h, g), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
    }
    assert.equal(service.zustandLesen().turnier.spiele[0].heimTore, 2);
  });

  test('unbekanntes Spiel wird gemeldet', () => {
    const { service } = mitSpielplan();
    assert.throws(() => service.ergebnisSetzen('spiel-99', 1, 0), fehler(FEHLER_CODE.SPIEL_UNBEKANNT));
  });

  test('Speicherfehler: Meldung wird weitergegeben, Ergebnis und Tabelle bleiben unverändert (TC-14)', () => {
    const { service, repo } = mitSpielplan();
    repo.speicherfehler = true;
    assert.throws(() => service.ergebnisSetzen('spiel-01', 3, 0), { name: 'SpeicherFehler' });
    const zustand = service.zustandLesen();
    assert.equal(zustand.turnier.spiele[0].heimTore, null);
    assert.ok(zustand.tabelle.every((z) => z.punkte === 0));
  });
});

describe('Beschädigte oder fachlich fehlerhafte gespeicherte Daten (UC-07 A3)', () => {
  test('Ladefehler wird gemeldet; ein neues Turnier ersetzt die Daten nur mit Bestätigung', () => {
    const repo = repository({ ladefehler: new SpeicherFehler(SPEICHER_FEHLER_CODE.DATEN_UNLESBAR, 'Beschädigt.') });
    const service = new TurnierService(repo);
    assert.deepEqual(service.zustandLesen().ladefehler, { code: 'DATEN_UNLESBAR', message: 'Beschädigt.' });
    assert.throws(() => service.turnierAnlegen('Neu'), fehler(FEHLER_CODE.ERSATZ_NICHT_BESTAETIGT));
    assert.equal(repo.anzahlSpeichern, 0);
    const zustand = service.turnierAnlegen('Neu', true);
    assert.equal(zustand.ladefehler, null);
    assert.equal(zustand.turnier.name, 'Neu');
  });

  test('doppelte Teamnamen (andere Schreibweise) im Speicher → Ladefehler DATEN_UNGUELTIG', () => {
    const start = {
      id: 'turnier-001', name: 'Cup', status: 'vorbereitung', spiele: [],
      mannschaften: [{ id: 'team-1', name: 'Team Rot' }, { id: 'team-2', name: 'team rot' }],
    };
    const zustand = new TurnierService(repository({ start })).zustandLesen();
    assert.equal(zustand.turnier, null);
    assert.equal(zustand.ladefehler.code, 'DATEN_UNGUELTIG');
  });

  test('fehlerhafter Spielplan im Speicher (Paarung doppelt) → Ladefehler DATEN_UNGUELTIG', () => {
    const { service, repo } = serviceMit('A', 'B', 'C', 'D');
    service.spielplanErzeugen();
    const daten = repo.gespeichert();
    daten.spiele[5] = { ...daten.spiele[5], heimTeamId: daten.spiele[0].heimTeamId, gastTeamId: daten.spiele[0].gastTeamId };
    const zustand = new TurnierService(repository({ start: daten })).zustandLesen();
    assert.equal(zustand.ladefehler.code, 'DATEN_UNGUELTIG');
  });
});
