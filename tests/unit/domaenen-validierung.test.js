// Unit-Tests für src/domain/domaenen-validierung.js (Issue #24).
// TC-Nummern verweisen auf die geplanten Testfälle in docs/03_traceability.md.
// Hier wird jeweils der Anteil der Domänenlogik geprüft; Oberfläche und Speichern folgen später.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bereinigeTeamname,
  pruefeEndstand,
  pruefePlatzFuerMannschaft,
  pruefeTeamAenderung,
  pruefeTeamanzahl,
  pruefeTeamname,
  pruefeTurniername,
} from '../../src/domain/domaenen-validierung.js';
import { FEHLER_CODE, ValidierungsFehler } from '../../src/domain/validierungs-fehler.js';
import { TURNIER_STATUS } from '../../src/domain/konstanten.js';

/** Erwarteter Fehler für assert.throws: richtige Fehlerart und richtiger Code. */
function fehler(code) {
  return { name: 'ValidierungsFehler', code };
}

/** Erzeugt eine Liste mit `anzahl` Test-Mannschaften. */
function mannschaftsliste(anzahl) {
  return Array.from({ length: anzahl }, (_, i) => ({ id: `team-${i + 1}`, name: `Team ${i + 1}` }));
}

describe('ValidierungsFehler', () => {
  test('ist ein normaler JavaScript-Fehler mit Code und deutscher Meldung', () => {
    const f = new ValidierungsFehler(FEHLER_CODE.TEAMNAME_LEER, 'Bitte gib einen Mannschaftsnamen ein.');
    assert.ok(f instanceof Error);
    assert.equal(f.name, 'ValidierungsFehler');
    assert.equal(f.code, 'TEAMNAME_LEER');
    assert.equal(f.message, 'Bitte gib einen Mannschaftsnamen ein.');
  });
});

describe('pruefeTurniername (REQ-01)', () => {
  test('„Freitagscup“ ist gültig', () => {
    assert.equal(pruefeTurniername('Freitagscup'), 'Freitagscup');
  });

  test('äußere Leerzeichen werden entfernt', () => {
    assert.equal(pruefeTurniername('  Freitagscup  '), 'Freitagscup');
  });

  test('leerer Name, nur Leerzeichen oder fehlende Eingabe werden abgewiesen', () => {
    for (const eingabe of ['', '   ', '\t', undefined, null, 42]) {
      assert.throws(() => pruefeTurniername(eingabe), fehler(FEHLER_CODE.TURNIERNAME_LEER), String(eingabe));
    }
  });
});

describe('bereinigeTeamname (D-03)', () => {
  test('entfernt Leerzeichen am Anfang und Ende', () => {
    assert.equal(bereinigeTeamname('  Team Rot  '), 'Team Rot');
  });

  test('behält Leerzeichen im Namen und die Groß-/Kleinschreibung', () => {
    assert.equal(bereinigeTeamname(' FC  St. Pauli '), 'FC  St. Pauli');
  });

  test('liefert bei fehlender Eingabe oder keinem Text einen leeren Text', () => {
    assert.equal(bereinigeTeamname(undefined), '');
    assert.equal(bereinigeTeamname(null), '');
    assert.equal(bereinigeTeamname(7), '');
  });
});

describe('pruefeTeamname beim Hinzufügen (REQ-02, TC-02)', () => {
  const vorhanden = [{ id: 'team-a', name: 'Team Rot' }];

  test('„  Team Rot  “ wird als „Team Rot“ übernommen', () => {
    assert.equal(pruefeTeamname('  Team Rot  ', []), 'Team Rot');
  });

  test('„team rot“ wird nach „Team Rot“ als Duplikat abgewiesen', () => {
    assert.throws(() => pruefeTeamname('team rot', vorhanden), fehler(FEHLER_CODE.TEAMNAME_DOPPELT));
  });

  test('Duplikat wird auch mit anderer Schreibweise und Rand-Leerzeichen erkannt', () => {
    assert.throws(() => pruefeTeamname('  TEAM ROT ', vorhanden), fehler(FEHLER_CODE.TEAMNAME_DOPPELT));
  });

  test('„Team Blau“ bleibt erlaubt', () => {
    assert.equal(pruefeTeamname('Team Blau', vorhanden), 'Team Blau');
  });

  test('nur Leerzeichen werden abgewiesen', () => {
    assert.throws(() => pruefeTeamname('   ', vorhanden), fehler(FEHLER_CODE.TEAMNAME_LEER));
  });

  test('die Fehlermeldung ist verständlich und nennt den Namen', () => {
    assert.throws(() => pruefeTeamname('team rot', vorhanden), {
      message: 'Eine Mannschaft mit dem Namen „team rot“ gibt es bereits.',
    });
  });

  test('die übergebene Mannschaftsliste wird nicht verändert', () => {
    const liste = [{ id: 'team-a', name: 'Team Rot' }];
    pruefeTeamname('Team Blau', liste);
    assert.deepEqual(liste, [{ id: 'team-a', name: 'Team Rot' }]);
  });
});

describe('pruefeTeamname beim Umbenennen (REQ-03, TC-03)', () => {
  const vorhanden = [
    { id: 'team-a', name: 'Team Rot' },
    { id: 'team-b', name: 'Team Blau' },
  ];

  test('„Team Rot“ wird zu „  Team Grün  “ umbenannt und als „Team Grün“ übernommen', () => {
    assert.equal(pruefeTeamname('  Team Grün  ', vorhanden, 'team-a'), 'Team Grün');
  });

  test('„team blau“ wird abgewiesen, wenn „Team Blau“ eine andere Mannschaft ist', () => {
    assert.throws(() => pruefeTeamname('team blau', vorhanden, 'team-a'), fehler(FEHLER_CODE.TEAMNAME_DOPPELT));
  });

  test('die umbenannte Mannschaft blockiert sich nicht selbst (z. B. nur andere Schreibweise)', () => {
    assert.equal(pruefeTeamname('TEAM ROT', vorhanden, 'team-a'), 'TEAM ROT');
  });
});

describe('pruefePlatzFuerMannschaft beim Hinzufügen (D-05, REQ-02)', () => {
  test('in der Vorbereitung sind auch weniger als 4 Mannschaften erlaubt (0 bis 3 vorhanden)', () => {
    for (const anzahl of [0, 1, 2, 3]) {
      assert.doesNotThrow(() => pruefePlatzFuerMannschaft(mannschaftsliste(anzahl)), String(anzahl));
    }
  });

  test('bei 7 vorhandenen Mannschaften darf die achte noch hinzukommen', () => {
    assert.doesNotThrow(() => pruefePlatzFuerMannschaft(mannschaftsliste(7)));
  });

  test('bei 8 vorhandenen Mannschaften wird die neunte abgelehnt', () => {
    assert.throws(() => pruefePlatzFuerMannschaft(mannschaftsliste(8)), fehler(FEHLER_CODE.TEAMANZAHL_MAXIMUM));
  });

  test('die Meldung erklärt die Obergrenze', () => {
    assert.throws(() => pruefePlatzFuerMannschaft(mannschaftsliste(8)), {
      message: 'Es sind bereits 8 Mannschaften erfasst. Mehr als 8 Mannschaften sind nicht möglich.',
    });
  });
});

describe('pruefeTeamanzahl (REQ-05, TC-05)', () => {
  test('4 und 8 Mannschaften sind zulässig', () => {
    assert.doesNotThrow(() => pruefeTeamanzahl(mannschaftsliste(4)));
    assert.doesNotThrow(() => pruefeTeamanzahl(mannschaftsliste(8)));
  });

  test('3 und 9 Mannschaften werden abgewiesen', () => {
    assert.throws(() => pruefeTeamanzahl(mannschaftsliste(3)), fehler(FEHLER_CODE.TEAMANZAHL_UNGUELTIG));
    assert.throws(() => pruefeTeamanzahl(mannschaftsliste(9)), fehler(FEHLER_CODE.TEAMANZAHL_UNGUELTIG));
  });

  test('ohne Mannschaften wird ebenfalls abgewiesen', () => {
    assert.throws(() => pruefeTeamanzahl([]), fehler(FEHLER_CODE.TEAMANZAHL_UNGUELTIG));
  });

  test('die Meldung nennt die Grenzen und die aktuelle Anzahl', () => {
    assert.throws(() => pruefeTeamanzahl(mannschaftsliste(3)), {
      message: 'Für den Spielplan sind 4 bis 8 Mannschaften erforderlich (aktuell: 3).',
    });
  });
});

describe('pruefeEndstand (REQ-08, TC-08)', () => {
  test('0:0 und 2:1 sind gültig', () => {
    assert.doesNotThrow(() => pruefeEndstand(0, 0));
    assert.doesNotThrow(() => pruefeEndstand(2, 1));
  });

  test('negative Zahlen werden abgewiesen (-1:2)', () => {
    assert.throws(() => pruefeEndstand(-1, 2), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
  });

  test('Kommazahlen werden abgewiesen (1,5:0)', () => {
    assert.throws(() => pruefeEndstand(1.5, 0), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
  });

  test('leere Eingaben werden abgewiesen und nie als 0 gewertet', () => {
    assert.throws(() => pruefeEndstand('', ''), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
    assert.throws(() => pruefeEndstand('', 1), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
    assert.throws(() => pruefeEndstand(null, null), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
    assert.throws(() => pruefeEndstand(undefined, 0), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
  });

  test('ein fehlender Wert auf nur einer Seite wird abgewiesen', () => {
    assert.throws(() => pruefeEndstand(2, null), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG));
  });

  test('Texte und Sonderwerte werden abgewiesen', () => {
    for (const wert of ['2', 'zwei', Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.throws(() => pruefeEndstand(wert, 0), fehler(FEHLER_CODE.ENDSTAND_UNGUELTIG), String(wert));
    }
  });
});

describe('pruefeTeamAenderung (REQ-15, TC-15)', () => {
  test('in der Vorbereitung sind Teamänderungen erlaubt', () => {
    assert.doesNotThrow(() => pruefeTeamAenderung({ status: TURNIER_STATUS.VORBEREITUNG }));
  });

  test('nach der Spielplanerstellung sind Teamänderungen gesperrt und die Meldung nennt den Grund', () => {
    assert.throws(() => pruefeTeamAenderung({ status: TURNIER_STATUS.SPIELPLAN_ERSTELLT }), {
      name: 'ValidierungsFehler',
      code: FEHLER_CODE.TEAMS_GESPERRT,
      message: /Spielplan ist bereits erstellt/,
    });
  });

  test('bei einem unbekannten Status bleibt die Mannschaftsliste vorsichtshalber gesperrt', () => {
    assert.throws(() => pruefeTeamAenderung({ status: 'unbekannt' }), fehler(FEHLER_CODE.TEAMS_GESPERRT));
  });
});
