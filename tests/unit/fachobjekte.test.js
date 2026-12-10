// Unit-Tests für src/domain/fachobjekte.js (Issue #24).
// Die erwartete Struktur stammt aus docs/design/02_datenmodell.md §3 und §4.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  erstelleMannschaft,
  erstelleSpiel,
  erstelleTurnier,
  istGewertet,
  setzeEndstand,
} from '../../src/domain/fachobjekte.js';
import { FEHLER_CODE } from '../../src/domain/validierungs-fehler.js';

describe('erstelleTurnier (REQ-01)', () => {
  test('neues Turnier hat die Struktur aus dem Datenmodell und ist in Vorbereitung', () => {
    assert.deepEqual(erstelleTurnier('turnier-001', 'Freitagscup'), {
      id: 'turnier-001',
      name: 'Freitagscup',
      status: 'vorbereitung',
      mannschaften: [],
      spiele: [],
    });
  });

  test('der Turniername wird bereinigt', () => {
    assert.equal(erstelleTurnier('turnier-001', '  Freitagscup ').name, 'Freitagscup');
  });

  test('ein leerer Turniername wird mit verständlicher Meldung abgewiesen', () => {
    assert.throws(() => erstelleTurnier('turnier-001', '   '), {
      name: 'ValidierungsFehler',
      code: FEHLER_CODE.TURNIERNAME_LEER,
    });
  });

  test('eine fehlende ID ist ein Programmierfehler (TypeError)', () => {
    assert.throws(() => erstelleTurnier('', 'Freitagscup'), TypeError);
    assert.throws(() => erstelleTurnier(undefined, 'Freitagscup'), TypeError);
  });
});

describe('erstelleMannschaft (REQ-02, D-03)', () => {
  test('„  Team Rot  “ wird als Mannschaft „Team Rot“ angelegt', () => {
    assert.deepEqual(erstelleMannschaft('team-a', '  Team Rot  '), { id: 'team-a', name: 'Team Rot' });
  });

  test('ein doppelter Name wird abgewiesen', () => {
    const vorhanden = [{ id: 'team-a', name: 'Team Rot' }];
    assert.throws(() => erstelleMannschaft('team-b', 'team rot', vorhanden), {
      name: 'ValidierungsFehler',
      code: FEHLER_CODE.TEAMNAME_DOPPELT,
    });
  });

  test('die Liste der vorhandenen Mannschaften wird nicht verändert', () => {
    const vorhanden = [{ id: 'team-a', name: 'Team Rot' }];
    erstelleMannschaft('team-b', 'Team Blau', vorhanden);
    assert.equal(vorhanden.length, 1);
  });

  test('eine fehlende ID ist ein Programmierfehler (TypeError)', () => {
    assert.throws(() => erstelleMannschaft('  ', 'Team Rot'), TypeError);
  });

  test('D-05: die ersten Mannschaften lassen sich nacheinander anlegen, auch unter 4', () => {
    const liste = [];
    for (let i = 1; i <= 3; i += 1) {
      liste.push(erstelleMannschaft(`team-${i}`, `Team ${i}`, liste));
    }
    assert.equal(liste.length, 3);
  });

  test('D-05: die achte Mannschaft wird angelegt, die neunte abgelehnt', () => {
    const liste = [];
    for (let i = 1; i <= 8; i += 1) {
      liste.push(erstelleMannschaft(`team-${i}`, `Team ${i}`, liste));
    }
    assert.equal(liste.length, 8);
    assert.throws(() => erstelleMannschaft('team-9', 'Team 9', liste), {
      name: 'ValidierungsFehler',
      code: FEHLER_CODE.TEAMANZAHL_MAXIMUM,
    });
  });
});

describe('erstelleSpiel (D-04)', () => {
  test('neues Spiel ist noch nicht gewertet: beide Torwerte sind null', () => {
    assert.deepEqual(erstelleSpiel('spiel-01', 1, 'team-a', 'team-d'), {
      id: 'spiel-01',
      runde: 1,
      heimTeamId: 'team-a',
      gastTeamId: 'team-d',
      heimTore: null,
      gastTore: null,
    });
  });

  test('die Runde muss eine ganze Zahl ab 1 sein', () => {
    for (const runde of [0, -1, 1.5, '1', null]) {
      assert.throws(() => erstelleSpiel('spiel-01', runde, 'team-a', 'team-b'), TypeError, String(runde));
    }
  });

  test('eine Mannschaft kann nicht gegen sich selbst spielen', () => {
    assert.throws(() => erstelleSpiel('spiel-01', 1, 'team-a', 'team-a'), TypeError);
  });

  test('fehlende IDs sind Programmierfehler (TypeError)', () => {
    assert.throws(() => erstelleSpiel('', 1, 'team-a', 'team-b'), TypeError);
    assert.throws(() => erstelleSpiel('spiel-01', 1, '', 'team-b'), TypeError);
    assert.throws(() => erstelleSpiel('spiel-01', 1, 'team-a', undefined), TypeError);
  });
});

describe('setzeEndstand (REQ-08, REQ-09)', () => {
  const spiel = erstelleSpiel('spiel-01', 1, 'team-a', 'team-b');

  test('ein gültiger Endstand wird eingetragen', () => {
    const gewertet = setzeEndstand(spiel, 2, 1);
    assert.equal(gewertet.heimTore, 2);
    assert.equal(gewertet.gastTore, 1);
    assert.equal(gewertet.id, 'spiel-01');
  });

  test('das ursprüngliche Spiel bleibt unverändert', () => {
    setzeEndstand(spiel, 2, 1);
    assert.equal(spiel.heimTore, null);
    assert.equal(spiel.gastTore, null);
  });

  test('ein Endstand kann korrigiert werden: 2:1 wird zu 1:1', () => {
    const korrigiert = setzeEndstand(setzeEndstand(spiel, 2, 1), 1, 1);
    assert.equal(korrigiert.heimTore, 1);
    assert.equal(korrigiert.gastTore, 1);
  });

  test('ungültige Torwerte werden abgewiesen, das Spiel bleibt ungewertet', () => {
    assert.throws(() => setzeEndstand(spiel, -1, 2), {
      name: 'ValidierungsFehler',
      code: FEHLER_CODE.ENDSTAND_UNGUELTIG,
    });
    assert.equal(istGewertet(spiel), false);
  });
});

describe('istGewertet', () => {
  test('ein neues Spiel ist nicht gewertet', () => {
    assert.equal(istGewertet(erstelleSpiel('spiel-01', 1, 'team-a', 'team-b')), false);
  });

  test('auch 0:0 zählt als gewertet', () => {
    const spiel = setzeEndstand(erstelleSpiel('spiel-01', 1, 'team-a', 'team-b'), 0, 0);
    assert.equal(istGewertet(spiel), true);
  });
});

describe('Übereinstimmung mit dem JSON-Format (02_datenmodell.md §3)', () => {
  test('ein Turnier übersteht Umwandlung in JSON und zurück ohne Veränderung', () => {
    const mannschaftA = erstelleMannschaft('team-a', 'Team Rot');
    const mannschaftB = erstelleMannschaft('team-b', 'Team Blau', [mannschaftA]);
    const turnier = {
      ...erstelleTurnier('turnier-001', 'Freitagscup'),
      mannschaften: [mannschaftA, mannschaftB],
      spiele: [
        setzeEndstand(erstelleSpiel('spiel-01', 1, 'team-a', 'team-b'), 2, 1),
        erstelleSpiel('spiel-02', 2, 'team-b', 'team-a'),
      ],
    };
    assert.deepEqual(JSON.parse(JSON.stringify(turnier)), turnier);
  });
});
