// Unit-Tests für src/storage/local-storage-adapter.js, turnier-struktur.js und turnier-repository.js (Issue #27).
// Grundlage: ADR-02, 02_datenmodell.md §3 bis §6, 05_entwurfsprinzipien.md §4.
// Statt des echten Browser-Speichers wird eine Test-Attrappe übergeben. So lassen sich auch
// Fehler des Browsers (Speicher voll, Zugriff gesperrt) gezielt nachstellen.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LocalStorageAdapter,
  SCHEMA_VERSION,
  SPEICHER_SCHLUESSEL,
} from '../../src/storage/local-storage-adapter.js';
import { SPEICHER_FEHLER_CODE } from '../../src/storage/speicher-fehler.js';
import { findeStrukturfehler } from '../../src/storage/turnier-struktur.js';
import { pruefeRepositoryVertrag } from '../../src/storage/turnier-repository.js';

/** Einfache Nachbildung von localStorage; kann Lese- oder Schreibfehler simulieren. */
class SpeicherAttrappe {
  constructor({ lesefehler = false, schreibfehler = false } = {}) {
    this.daten = new Map();
    this.lesefehler = lesefehler;
    this.schreibfehler = schreibfehler;
  }

  getItem(schluessel) {
    if (this.lesefehler) {
      throw new Error('SecurityError: Zugriff verweigert');
    }
    return this.daten.has(schluessel) ? this.daten.get(schluessel) : null;
  }

  setItem(schluessel, wert) {
    if (this.schreibfehler) {
      const fehler = new Error('Speicherkontingent überschritten');
      fehler.name = 'QuotaExceededError';
      throw fehler;
    }
    this.daten.set(schluessel, String(wert));
  }
}

/** Gültiges Turnier in Vorbereitung (Beispiel aus 02_datenmodell.md §3, ohne Spiele). */
function turnierInVorbereitung() {
  return {
    id: 'turnier-001',
    name: 'Freitagscup',
    status: 'vorbereitung',
    mannschaften: [
      { id: 'team-a', name: 'Team Rot' },
      { id: 'team-b', name: 'Team Blau' },
      { id: 'team-c', name: 'Team Grün' },
    ],
    spiele: [],
  };
}

/** Gültiges Turnier mit Spielplan und einem Ergebnis (Beispiel aus 02_datenmodell.md §3). */
function turnierMitSpielplan() {
  const spiel = (id, runde, heim, gast, h = null, g = null) => ({
    id, runde, heimTeamId: heim, gastTeamId: gast, heimTore: h, gastTore: g,
  });
  return {
    id: 'turnier-001',
    name: 'Freitagscup',
    status: 'spielplan_erstellt',
    mannschaften: [
      { id: 'team-a', name: 'Team Rot' },
      { id: 'team-b', name: 'Team Blau' },
      { id: 'team-c', name: 'Team Grün' },
      { id: 'team-d', name: 'Team Gelb' },
    ],
    spiele: [
      spiel('spiel-01', 1, 'team-a', 'team-d', 2, 1),
      spiel('spiel-02', 1, 'team-b', 'team-c'),
      spiel('spiel-03', 2, 'team-a', 'team-c'),
      spiel('spiel-04', 2, 'team-d', 'team-b'),
      spiel('spiel-05', 3, 'team-a', 'team-b'),
      spiel('spiel-06', 3, 'team-c', 'team-d'),
    ],
  };
}

/** Erwarteter SpeicherFehler mit Code. */
function speicherFehler(code) {
  return { name: 'SpeicherFehler', code };
}

describe('Schlüssel und Format (02_datenmodell.md §3/§4)', () => {
  test('Schlüssel ist „matchday.turnier.v1“ und Schema-Version 1', () => {
    assert.equal(SPEICHER_SCHLUESSEL, 'matchday.turnier.v1');
    assert.equal(SCHEMA_VERSION, 1);
  });

  test('gespeichert wird { schemaVersion: 1, turnier } als JSON unter genau diesem Schlüssel', () => {
    const speicher = new SpeicherAttrappe();
    new LocalStorageAdapter(speicher).speichern(turnierInVorbereitung());
    assert.deepEqual([...speicher.daten.keys()], ['matchday.turnier.v1']);
    assert.deepEqual(JSON.parse(speicher.daten.get(SPEICHER_SCHLUESSEL)), {
      schemaVersion: 1,
      turnier: turnierInVorbereitung(),
    });
  });

  test('der Adapter erfüllt den Vertrag TurnierRepository (laden und speichern)', () => {
    const adapter = new LocalStorageAdapter(new SpeicherAttrappe());
    assert.equal(pruefeRepositoryVertrag(adapter), adapter);
  });

  test('ein Objekt ohne laden/speichern erfüllt den Vertrag nicht', () => {
    assert.throws(() => pruefeRepositoryVertrag({ laden() {} }), TypeError);
    assert.throws(() => pruefeRepositoryVertrag(null), TypeError);
  });
});

describe('Laden (REQ-14, 02_datenmodell.md §5/§6)', () => {
  test('ohne gespeichertes Turnier liefert laden() null (frisches Browserprofil)', () => {
    assert.equal(new LocalStorageAdapter(new SpeicherAttrappe()).laden(), null);
  });

  test('Turnier in Vorbereitung mit 3 Mannschaften wird gespeichert und unverändert wieder geladen', () => {
    const speicher = new SpeicherAttrappe();
    new LocalStorageAdapter(speicher).speichern(turnierInVorbereitung());
    assert.deepEqual(new LocalStorageAdapter(speicher).laden(), turnierInVorbereitung());
  });

  test('Turnier mit Runden, gewertetem und ungewertetem Spiel wird vollständig wiederhergestellt', () => {
    const speicher = new SpeicherAttrappe();
    new LocalStorageAdapter(speicher).speichern(turnierMitSpielplan());
    // Neuer Adapter auf demselben Speicher = Neuladen der Seite
    const geladen = new LocalStorageAdapter(speicher).laden();
    assert.deepEqual(geladen, turnierMitSpielplan());
    assert.equal(geladen.spiele[1].heimTore, null);
  });

  test('erneutes Speichern ersetzt das bisherige Turnier (genau ein Turnier, D-02)', () => {
    const speicher = new SpeicherAttrappe();
    const adapter = new LocalStorageAdapter(speicher);
    adapter.speichern(turnierInVorbereitung());
    adapter.speichern({ ...turnierInVorbereitung(), id: 'turnier-002', name: 'Hallencup' });
    assert.equal(speicher.daten.size, 1);
    assert.equal(adapter.laden().name, 'Hallencup');
  });

  test('das geladene Turnier ist eine eigene Kopie: Änderungen daran ändern den Speicher nicht', () => {
    const speicher = new SpeicherAttrappe();
    const adapter = new LocalStorageAdapter(speicher);
    adapter.speichern(turnierInVorbereitung());
    const geladen = adapter.laden();
    geladen.name = 'Verändert';
    assert.equal(adapter.laden().name, 'Freitagscup');
  });
});

describe('Fehler beim Laden: Meldung statt stillem Datenverlust (02_datenmodell.md §5 Nr. 7)', () => {
  /** Legt Rohdaten in den Speicher, lädt und prüft, dass die Rohdaten danach unverändert sind. */
  function ladenMitRohdaten(rohdaten, erwarteterCode) {
    const speicher = new SpeicherAttrappe();
    speicher.daten.set(SPEICHER_SCHLUESSEL, rohdaten);
    assert.throws(() => new LocalStorageAdapter(speicher).laden(), speicherFehler(erwarteterCode));
    assert.equal(speicher.daten.get(SPEICHER_SCHLUESSEL), rohdaten, 'Rohdaten dürfen nicht verändert werden');
  }

  test('ungültiges JSON → DATEN_UNLESBAR, Daten bleiben unverändert', () => {
    ladenMitRohdaten('{ kaputt', SPEICHER_FEHLER_CODE.DATEN_UNLESBAR);
  });

  test('leerer Text → DATEN_UNLESBAR', () => {
    ladenMitRohdaten('', SPEICHER_FEHLER_CODE.DATEN_UNLESBAR);
  });

  test('unbekannte Schema-Version 2 → SCHEMA_UNBEKANNT, Daten bleiben unverändert', () => {
    ladenMitRohdaten(JSON.stringify({ schemaVersion: 2, turnier: turnierInVorbereitung() }), SPEICHER_FEHLER_CODE.SCHEMA_UNBEKANNT);
  });

  test('fehlende Schema-Version → SCHEMA_UNBEKANNT', () => {
    ladenMitRohdaten(JSON.stringify({ turnier: turnierInVorbereitung() }), SPEICHER_FEHLER_CODE.SCHEMA_UNBEKANNT);
  });

  test('JSON „null“ ist kein Turnier → SCHEMA_UNBEKANNT statt „kein Turnier vorhanden“', () => {
    ladenMitRohdaten('null', SPEICHER_FEHLER_CODE.SCHEMA_UNBEKANNT);
  });

  test('falsche Struktur → DATEN_UNGUELTIG mit technischem Detail, Daten bleiben unverändert', () => {
    const kaputt = { ...turnierInVorbereitung(), mannschaften: [{ id: 'team-a', name: '   ' }] };
    const speicher = new SpeicherAttrappe();
    const rohdaten = JSON.stringify({ schemaVersion: 1, turnier: kaputt });
    speicher.daten.set(SPEICHER_SCHLUESSEL, rohdaten);
    assert.throws(() => new LocalStorageAdapter(speicher).laden(), {
      name: 'SpeicherFehler',
      code: SPEICHER_FEHLER_CODE.DATEN_UNGUELTIG,
      detail: 'mannschaften[0] braucht eine ID und einen nicht leeren Namen.',
    });
    assert.equal(speicher.daten.get(SPEICHER_SCHLUESSEL), rohdaten);
  });

  test('die Meldungen sind verständlich und sagen, dass nichts verändert wurde', () => {
    const speicher = new SpeicherAttrappe();
    speicher.daten.set(SPEICHER_SCHLUESSEL, '{ kaputt');
    assert.throws(() => new LocalStorageAdapter(speicher).laden(), {
      message: 'Die gespeicherten Turnierdaten sind beschädigt und können nicht gelesen werden. Die gespeicherten Daten wurden nicht verändert.',
    });
  });

  test('Lesefehler des Browsers → LADEN_FEHLGESCHLAGEN mit ursprünglichem Fehler als Ursache', () => {
    assert.throws(() => new LocalStorageAdapter(new SpeicherAttrappe({ lesefehler: true })).laden(), (fehler) => {
      assert.equal(fehler.code, SPEICHER_FEHLER_CODE.LADEN_FEHLGESCHLAGEN);
      assert.match(String(fehler.cause), /SecurityError/);
      return true;
    });
  });

  test('ohne verfügbaren Browser-Speicher → SPEICHER_NICHT_VERFUEGBAR beim Laden und Speichern', () => {
    const adapter = new LocalStorageAdapter(null);
    assert.throws(() => adapter.laden(), speicherFehler(SPEICHER_FEHLER_CODE.SPEICHER_NICHT_VERFUEGBAR));
    assert.throws(() => adapter.speichern(turnierInVorbereitung()), speicherFehler(SPEICHER_FEHLER_CODE.SPEICHER_NICHT_VERFUEGBAR));
  });
});

describe('Fehler beim Speichern: kein falscher Erfolg (02_datenmodell.md §5 Nr. 4/5)', () => {
  test('Speicher voll → SPEICHERN_FEHLGESCHLAGEN, der alte Stand bleibt erhalten', () => {
    const speicher = new SpeicherAttrappe();
    new LocalStorageAdapter(speicher).speichern(turnierInVorbereitung());
    speicher.schreibfehler = true;

    assert.throws(
      () => new LocalStorageAdapter(speicher).speichern({ ...turnierInVorbereitung(), name: 'Hallencup' }),
      speicherFehler(SPEICHER_FEHLER_CODE.SPEICHERN_FEHLGESCHLAGEN),
    );
    speicher.schreibfehler = false;
    assert.equal(new LocalStorageAdapter(speicher).laden().name, 'Freitagscup');
  });

  test('die Meldung sagt, dass der zuletzt gespeicherte Stand erhalten bleibt', () => {
    assert.throws(() => new LocalStorageAdapter(new SpeicherAttrappe({ schreibfehler: true })).speichern(turnierInVorbereitung()), {
      message: 'Das Turnier konnte nicht gespeichert werden. Der zuletzt gespeicherte Stand bleibt erhalten.',
    });
  });

  test('ein Turnier mit falscher Struktur wird gar nicht erst geschrieben (TypeError)', () => {
    const speicher = new SpeicherAttrappe();
    assert.throws(() => new LocalStorageAdapter(speicher).speichern({ ...turnierInVorbereitung(), status: 'beendet' }), TypeError);
    assert.equal(speicher.daten.size, 0);
  });
});

describe('Strukturprüfung findeStrukturfehler (02_datenmodell.md §4)', () => {
  test('gültige Turniere haben keinen Strukturfehler', () => {
    assert.equal(findeStrukturfehler(turnierInVorbereitung()), null);
    assert.equal(findeStrukturfehler(turnierMitSpielplan()), null);
    assert.equal(findeStrukturfehler({ ...turnierInVorbereitung(), mannschaften: [] }), null);
  });

  const mitSpielplan = turnierMitSpielplan();
  const ersetzeSpiel = (index, aenderung) =>
    ({ ...mitSpielplan, spiele: mitSpielplan.spiele.map((s, i) => (i === index ? { ...s, ...aenderung } : s)) });
  // [Beschreibung, Daten, Teil der erwarteten Fehlerbeschreibung] – so ist sicher, dass genau die passende Regel greift.
  const fehlerfaelle = [
    ['kein Objekt', null, 'kein Objekt'],
    ['Liste statt Objekt', [], 'kein Objekt'],
    ['fehlende Turnier-ID', { ...turnierInVorbereitung(), id: '' }, 'turnier.id'],
    ['leerer Turniername', { ...turnierInVorbereitung(), name: '  ' }, 'turnier.name'],
    ['unbekannter Status', { ...turnierInVorbereitung(), status: 'beendet' }, 'turnier.status'],
    ['Mannschaften keine Liste', { ...turnierInVorbereitung(), mannschaften: {} }, 'keine Liste'],
    ['Mannschaft ohne Namen', { ...turnierInVorbereitung(), mannschaften: [{ id: 'team-a' }] }, 'nicht leeren Namen'],
    ['doppelte Mannschafts-ID', { ...turnierInVorbereitung(), mannschaften: [{ id: 'x', name: 'A' }, { id: 'x', name: 'B' }] }, 'Mannschafts-ID'],
    ['9 Mannschaften (D-05)', {
      ...turnierInVorbereitung(),
      mannschaften: Array.from({ length: 9 }, (_, i) => ({ id: `t${i}`, name: `Team ${i}` })),
    }, 'höchstens 8'],
    ['Spiele in der Vorbereitung', {
      ...turnierInVorbereitung(),
      spiele: [{ id: 'spiel-01', runde: 1, heimTeamId: 'team-a', gastTeamId: 'team-b', heimTore: null, gastTore: null }],
    }, 'Vorbereitung'],
    ['zu wenige Spiele nach Spielplanerstellung', { ...mitSpielplan, spiele: mitSpielplan.spiele.slice(1) }, 'werden 6 Spiele erwartet'],
    ['doppelte Spiel-ID', ersetzeSpiel(1, { id: 'spiel-01' }), 'Spiel-ID'],
    ['Runde 0', ersetzeSpiel(0, { runde: 0 }), 'Runde'],
    ['unbekannte Mannschaft im Spiel', ersetzeSpiel(0, { gastTeamId: 'team-x' }), 'unbekannte Mannschaft'],
    ['Mannschaft gegen sich selbst', ersetzeSpiel(0, { gastTeamId: 'team-a' }), 'gleich'],
    ['nur ein Torwert eingetragen', ersetzeSpiel(1, { heimTore: 3 }), 'Tore müssen'],
    ['negative Tore', ersetzeSpiel(0, { heimTore: -1 }), 'Tore müssen'],
    ['Tore als Text', ersetzeSpiel(0, { heimTore: '2' }), 'Tore müssen'],
  ];
  for (const [beschreibung, daten, erwartet] of fehlerfaelle) {
    test(`erkennt: ${beschreibung}`, () => {
      const fehler = findeStrukturfehler(daten);
      assert.equal(typeof fehler, 'string');
      assert.ok(fehler.includes(erwartet), `Meldung „${fehler}“ enthält nicht „${erwartet}“`);
    });
  }
});
