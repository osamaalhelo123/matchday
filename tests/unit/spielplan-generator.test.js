// Unit-Tests für src/domain/spielplan-generator.js (Issue #25).
// Grundlage: REQ-05 bis REQ-07, D-04, Tabelle und geplante Tests in docs/design/03_ablauf-spielplan.md §3/§4.
// Die Hilfsfunktionen hier prüfen den Spielplan unabhängig vom Code des Generators.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { generieren, pruefeSpielplan } from '../../src/domain/spielplan-generator.js';
import { FEHLER_CODE } from '../../src/domain/validierungs-fehler.js';

/** Erzeugt `anzahl` Test-Mannschaften team-1, team-2, … */
function mannschaftsliste(anzahl) {
  return Array.from({ length: anzahl }, (_, i) => ({ id: `team-${i + 1}`, name: `Team ${i + 1}` }));
}

/** Paarung unabhängig von Heim/Gast, z. B. "team-1|team-4". */
function paarung(spiel) {
  return [spiel.heimTeamId, spiel.gastTeamId].sort().join('|');
}

/** Alle Spiele einer Runde. */
function spieleDerRunde(spiele, runde) {
  return spiele.filter((spiel) => spiel.runde === runde);
}

/** Mannschaften, die in einer Runde nicht spielen. */
function spielfreiInRunde(mannschaften, spiele, runde) {
  const spielend = new Set(spieleDerRunde(spiele, runde).flatMap((s) => [s.heimTeamId, s.gastTeamId]));
  return mannschaften.filter((m) => !spielend.has(m.id)).map((m) => m.id);
}

describe('Beispiel aus 02_datenmodell.md §3 (4 Mannschaften)', () => {
  test('erzeugt genau die dokumentierten Paarungen, Runden und IDs; alle Spiele noch ohne Ergebnis', () => {
    const mannschaften = [
      { id: 'team-a', name: 'Team Rot' },
      { id: 'team-b', name: 'Team Blau' },
      { id: 'team-c', name: 'Team Grün' },
      { id: 'team-d', name: 'Team Gelb' },
    ];
    const kurz = generieren(mannschaften).map((s) => [s.id, s.runde, s.heimTeamId, s.gastTeamId, s.heimTore, s.gastTore]);
    assert.deepEqual(kurz, [
      ['spiel-01', 1, 'team-a', 'team-d', null, null],
      ['spiel-02', 1, 'team-b', 'team-c', null, null],
      ['spiel-03', 2, 'team-a', 'team-c', null, null],
      ['spiel-04', 2, 'team-d', 'team-b', null, null],
      ['spiel-05', 3, 'team-a', 'team-b', null, null],
      ['spiel-06', 3, 'team-c', 'team-d', null, null],
    ]);
  });
});

describe('Runden und Spielanzahl laut Entwurf (TC-06, 03_ablauf-spielplan.md §3)', () => {
  const erwartet = [
    { teams: 4, runden: 3, spiele: 6, jeRunde: 2 },
    { teams: 5, runden: 5, spiele: 10, jeRunde: 2 },
    { teams: 8, runden: 7, spiele: 28, jeRunde: 4 },
  ];
  for (const e of erwartet) {
    test(`${e.teams} Mannschaften: ${e.runden} Runden, ${e.spiele} Spiele, ${e.jeRunde} Spiele je Runde`, () => {
      const spiele = generieren(mannschaftsliste(e.teams));
      assert.equal(spiele.length, e.spiele);
      assert.equal(new Set(spiele.map((s) => s.runde)).size, e.runden);
      for (let runde = 1; runde <= e.runden; runde += 1) {
        assert.equal(spieleDerRunde(spiele, runde).length, e.jeRunde, `Runde ${runde}`);
      }
    });
  }
});

describe('Jeder gegen jeden für alle zulässigen Größen (REQ-06, D-04)', () => {
  for (const anzahl of [4, 5, 6, 7, 8]) {
    test(`${anzahl} Mannschaften: jede Paarung genau einmal, niemand doppelt in einer Runde`, () => {
      const mannschaften = mannschaftsliste(anzahl);
      const spiele = generieren(mannschaften);

      // n · (n − 1) / 2 Spiele, alle Paarungen verschieden
      assert.equal(spiele.length, (anzahl * (anzahl - 1)) / 2);
      assert.equal(new Set(spiele.map(paarung)).size, spiele.length);

      // Jede mögliche Paarung kommt vor
      for (let i = 0; i < anzahl; i += 1) {
        for (let j = i + 1; j < anzahl; j += 1) {
          const gesucht = [mannschaften[i].id, mannschaften[j].id].sort().join('|');
          assert.ok(spiele.some((s) => paarung(s) === gesucht), `fehlende Paarung ${gesucht}`);
        }
      }

      // Keine Mannschaft gegen sich selbst, keine doppelt in derselben Runde
      for (const spiel of spiele) {
        assert.notEqual(spiel.heimTeamId, spiel.gastTeamId);
      }
      for (const runde of new Set(spiele.map((s) => s.runde))) {
        const teams = spieleDerRunde(spiele, runde).flatMap((s) => [s.heimTeamId, s.gastTeamId]);
        assert.equal(new Set(teams).size, teams.length, `Runde ${runde}`);
      }
    });
  }
});

describe('Ungerade Mannschaftszahl mit Freilos (D-04)', () => {
  for (const anzahl of [5, 7]) {
    test(`${anzahl} Mannschaften: in jeder Runde genau eine spielfrei, jede genau einmal insgesamt`, () => {
      const mannschaften = mannschaftsliste(anzahl);
      const spiele = generieren(mannschaften);
      const spielfreiGesamt = [];
      for (let runde = 1; runde <= anzahl; runde += 1) {
        const spielfrei = spielfreiInRunde(mannschaften, spiele, runde);
        assert.equal(spielfrei.length, 1, `Runde ${runde}`);
        spielfreiGesamt.push(...spielfrei);
      }
      assert.deepEqual([...spielfreiGesamt].sort(), mannschaften.map((m) => m.id).sort());
    });
  }

  test('das Freilos erscheint nie als Mannschaft in einem Spiel', () => {
    for (const spiel of generieren(mannschaftsliste(7))) {
      assert.equal(typeof spiel.heimTeamId, 'string');
      assert.equal(typeof spiel.gastTeamId, 'string');
    }
  });
});

describe('Gerade Mannschaftszahl', () => {
  test('6 Mannschaften: in jeder Runde spielen alle, niemand ist spielfrei', () => {
    const mannschaften = mannschaftsliste(6);
    const spiele = generieren(mannschaften);
    for (let runde = 1; runde <= 5; runde += 1) {
      assert.deepEqual(spielfreiInRunde(mannschaften, spiele, runde), [], `Runde ${runde}`);
    }
  });
});

describe('Feste Reihenfolge und Eigenschaften der Spiele', () => {
  test('gleiche Eingabe ergibt immer denselben Spielplan', () => {
    assert.deepEqual(generieren(mannschaftsliste(7)), generieren(mannschaftsliste(7)));
  });

  test('die übergebene Mannschaftsliste wird nicht verändert', () => {
    const mannschaften = mannschaftsliste(5);
    const kopie = JSON.parse(JSON.stringify(mannschaften));
    generieren(mannschaften);
    assert.deepEqual(mannschaften, kopie);
  });

  test('IDs sind eindeutig und fortlaufend (spiel-01 bis spiel-28), Spiele nach Runden sortiert', () => {
    const spiele = generieren(mannschaftsliste(8));
    assert.deepEqual(
      spiele.map((s) => s.id),
      Array.from({ length: 28 }, (_, i) => `spiel-${String(i + 1).padStart(2, '0')}`),
    );
    const runden = spiele.map((s) => s.runde);
    assert.deepEqual(runden, [...runden].sort((a, b) => a - b));
  });

  test('alle erzeugten Spiele sind noch nicht gewertet', () => {
    for (const spiel of generieren(mannschaftsliste(6))) {
      assert.equal(spiel.heimTore, null);
      assert.equal(spiel.gastTore, null);
    }
  });
});

describe('Ablehnung ungültiger Eingaben (REQ-05, TC-05)', () => {
  test('mit 3 Mannschaften wird kein Spielplan erzeugt', () => {
    assert.throws(() => generieren(mannschaftsliste(3)), {
      name: 'ValidierungsFehler',
      code: FEHLER_CODE.TEAMANZAHL_UNGUELTIG,
    });
  });

  test('mit 9 Mannschaften wird kein Spielplan erzeugt', () => {
    assert.throws(() => generieren(mannschaftsliste(9)), {
      name: 'ValidierungsFehler',
      code: FEHLER_CODE.TEAMANZAHL_UNGUELTIG,
    });
  });

  test('doppelte oder fehlende Mannschafts-IDs sind Programmierfehler (TypeError)', () => {
    const doppelt = [...mannschaftsliste(3), { id: 'team-1', name: 'Noch ein Team' }];
    assert.throws(() => generieren(doppelt), TypeError);
    const ohneId = [...mannschaftsliste(3), { name: 'Ohne ID' }];
    assert.throws(() => generieren(ohneId), TypeError);
  });
});

describe('pruefeSpielplan erkennt fehlerhafte Spielpläne (Schritt „Paarungen korrekt?“)', () => {
  const mannschaften = mannschaftsliste(4);
  const gueltig = () => generieren(mannschaften);

  test('ein erzeugter Spielplan wird akzeptiert', () => {
    assert.doesNotThrow(() => pruefeSpielplan(mannschaften, gueltig()));
  });

  test('ein fehlendes Spiel wird erkannt', () => {
    assert.throws(() => pruefeSpielplan(mannschaften, gueltig().slice(1)), /5 statt 6 Spiele/);
  });

  test('eine doppelte Paarung wird erkannt', () => {
    const spiele = gueltig();
    spiele[5] = { ...spiele[5], heimTeamId: spiele[0].gastTeamId, gastTeamId: spiele[0].heimTeamId };
    assert.throws(() => pruefeSpielplan(mannschaften, spiele), /doppelt/);
  });

  test('eine Mannschaft zweimal in derselben Runde wird erkannt', () => {
    const spiele = gueltig();
    // spiel-05 (team-1 gegen team-2) in Runde 1 verschieben, wo team-1 schon spielt
    spiele[4] = { ...spiele[4], runde: 1 };
    assert.throws(() => pruefeSpielplan(mannschaften, spiele), /mehrfach/);
  });

  test('eine unbekannte Mannschaft wird erkannt', () => {
    const spiele = gueltig();
    spiele[0] = { ...spiele[0], gastTeamId: 'team-x' };
    assert.throws(() => pruefeSpielplan(mannschaften, spiele), /unbekannte Mannschaft/);
  });

  test('eine ungültige Rundennummer wird erkannt', () => {
    const spiele = gueltig();
    spiele[0] = { ...spiele[0], runde: 4 };
    assert.throws(() => pruefeSpielplan(mannschaften, spiele), /ungültige Runde/);
  });
});
