// Unit-Tests für src/domain/tabellen-rechner.js (Issue #26).
// Grundlage: REQ-09 bis REQ-13, D-01, Verhaltensbeispiele in docs/design/01_klassendiagramm.md §4.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { berechnen } from '../../src/domain/tabellen-rechner.js';
import { erstelleSpiel, setzeEndstand } from '../../src/domain/fachobjekte.js';
import { generieren } from '../../src/domain/spielplan-generator.js';

/** Mannschaften aus Paaren [id, name]. */
function teams(...paare) {
  return paare.map(([id, name]) => ({ id, name }));
}

let laufendeNummer = 0;
/** Spiel zwischen zwei Teams; ohne Tore bleibt es ungewertet. */
function spiel(heimTeamId, gastTeamId, heimTore = null, gastTore = null) {
  laufendeNummer += 1;
  const neu = erstelleSpiel(`spiel-${laufendeNummer}`, 1, heimTeamId, gastTeamId);
  return heimTore === null ? neu : setzeEndstand(neu, heimTore, gastTore);
}

/** Zeile einer Mannschaft aus der Tabelle. */
function zeileVon(tabelle, teamId) {
  return tabelle.find((zeile) => zeile.teamId === teamId);
}

const VIER = teams(['a', 'Team A'], ['b', 'Team B'], ['c', 'Team C'], ['d', 'Team D']);

describe('Punkte (REQ-10, TC-10)', () => {
  test('2:1 ergibt 3 Punkte für den Sieger und 0 für den Verlierer', () => {
    const tabelle = berechnen(VIER, [spiel('a', 'b', 2, 1)]);
    assert.equal(zeileVon(tabelle, 'a').punkte, 3);
    assert.equal(zeileVon(tabelle, 'b').punkte, 0);
  });

  test('1:1 ergibt je 1 Punkt', () => {
    const tabelle = berechnen(VIER, [spiel('a', 'b', 1, 1)]);
    assert.equal(zeileVon(tabelle, 'a').punkte, 1);
    assert.equal(zeileVon(tabelle, 'b').punkte, 1);
  });

  test('auch 0:0 ist ein gewertetes Unentschieden', () => {
    const tabelle = berechnen(VIER, [spiel('a', 'b', 0, 0)]);
    assert.equal(zeileVon(tabelle, 'a').unentschieden, 1);
    assert.equal(zeileVon(tabelle, 'a').spiele, 1);
  });

  test('ein Spiel ohne Ergebnis bringt keine Punkte und zählt nicht als gespieltes Spiel', () => {
    const tabelle = berechnen(VIER, [spiel('a', 'b')]);
    for (const zeile of tabelle) {
      assert.equal(zeile.punkte, 0);
      assert.equal(zeile.spiele, 0);
    }
  });
});

describe('Statistik je Mannschaft (REQ-11, TC-11)', () => {
  test('nach einem 2:1-Sieg: SP=1, S=1, U=0, N=0, T=2, GT=1, TD=+1, PKT=3 (Beispiel aus REQ-11)', () => {
    const tabelle = berechnen(VIER, [spiel('a', 'b', 2, 1)]);
    assert.deepEqual(zeileVon(tabelle, 'a'), {
      teamId: 'a', rang: 1, spiele: 1, siege: 1, unentschieden: 0, niederlagen: 0,
      tore: 2, gegentore: 1, tordifferenz: 1, punkte: 3,
    });
    assert.deepEqual(zeileVon(tabelle, 'b'), {
      teamId: 'b', rang: 4, spiele: 1, siege: 0, unentschieden: 0, niederlagen: 1,
      tore: 1, gegentore: 2, tordifferenz: -1, punkte: 0,
    });
  });

  test('mehrere Spiele werden zusammengezählt (Sieg, Unentschieden, Niederlage)', () => {
    const tabelle = berechnen(VIER, [spiel('a', 'b', 2, 1), spiel('c', 'a', 0, 0), spiel('a', 'd', 1, 3)]);
    const a = zeileVon(tabelle, 'a');
    assert.deepEqual(
      [a.spiele, a.siege, a.unentschieden, a.niederlagen, a.tore, a.gegentore, a.tordifferenz, a.punkte],
      [3, 1, 1, 1, 3, 4, -1, 4],
    );
  });

  test('jede Zeile hat genau die Felder der TabellenZeile aus dem Klassendiagramm', () => {
    const [zeile] = berechnen(VIER, []);
    assert.deepEqual(Object.keys(zeile), [
      'teamId', 'rang', 'spiele', 'siege', 'unentschieden', 'niederlagen',
      'tore', 'gegentore', 'tordifferenz', 'punkte',
    ]);
  });

  test('alle Mannschaften erscheinen, auch ohne gewertetes Spiel (mit lauter Nullen)', () => {
    const tabelle = berechnen(VIER, [spiel('a', 'b', 2, 1)]);
    assert.equal(tabelle.length, 4);
    const c = zeileVon(tabelle, 'c');
    assert.deepEqual([c.spiele, c.tore, c.gegentore, c.tordifferenz, c.punkte], [0, 0, 0, 0, 0]);
  });
});

describe('Sortierung nach Punkten, Tordifferenz, Toren (REQ-12)', () => {
  test('mehr Punkte stehen oben', () => {
    const tabelle = berechnen(VIER, [spiel('d', 'a', 1, 0), spiel('c', 'b', 1, 1)]);
    assert.deepEqual(tabelle.map((z) => z.teamId).slice(0, 1), ['d']);
  });

  test('bei gleichen Punkten entscheidet die bessere Tordifferenz', () => {
    // A und B je 3 Punkte; A mit TD +3, B mit TD +1
    const tabelle = berechnen(VIER, [spiel('b', 'd', 1, 0), spiel('a', 'c', 3, 0)]);
    assert.deepEqual(tabelle.map((z) => z.teamId), ['a', 'b', 'd', 'c']);
    assert.deepEqual(tabelle.map((z) => z.rang), [1, 2, 3, 4]);
  });

  test('bei gleichen Punkten und gleicher Tordifferenz entscheiden die erzielten Tore', () => {
    // A und B je 3 Punkte und TD +1; A hat 3 Tore, B nur 1. Ebenso C (2 Tore) vor D (0 Tore).
    const tabelle = berechnen(VIER, [spiel('b', 'd', 1, 0), spiel('a', 'c', 3, 2)]);
    assert.deepEqual(tabelle.map((z) => z.teamId), ['a', 'b', 'c', 'd']);
    assert.deepEqual(tabelle.map((z) => z.rang), [1, 2, 3, 4]);
  });
});

describe('Gleichstand und Ränge (REQ-12, D-01, TC-12)', () => {
  test('zwei gemeinsam Erstplatzierte: Ränge 1, 1, 3', () => {
    // A und B: 3 Punkte, TD +1, 1 Tor; C: 3 Punkte, TD 0; D: 0 Punkte
    const tabelle = berechnen(VIER, [spiel('a', 'c', 1, 0), spiel('b', 'd', 1, 0), spiel('c', 'd', 2, 1)]);
    assert.deepEqual(tabelle.map((z) => z.rang), [1, 1, 3, 4]);
    assert.deepEqual(tabelle.map((z) => z.teamId), ['a', 'b', 'c', 'd']);
  });

  test('Tabellenführer und drei gleichauf: Ränge 1, 2, 2, 2, 5 (Beispiel aus 01_klassendiagramm.md §4)', () => {
    const fuenf = teams(['l', 'Leader'], ['x', 'Zebra'], ['y', 'Adler'], ['z', 'Möwe'], ['w', 'Letzter']);
    const tabelle = berechnen(fuenf, [
      spiel('l', 'w', 5, 0),
      spiel('x', 'w', 1, 0),
      spiel('y', 'w', 1, 0),
      spiel('z', 'w', 1, 0),
    ]);
    assert.deepEqual(tabelle.map((z) => z.rang), [1, 2, 2, 2, 5]);
  });

  test('innerhalb eines Gleichstands alphabetisch: Adler, Möwe, Zebra – alle auf Platz 2', () => {
    const fuenf = teams(['l', 'Leader'], ['x', 'Zebra'], ['y', 'Adler'], ['z', 'Möwe'], ['w', 'Letzter']);
    const tabelle = berechnen(fuenf, [
      spiel('l', 'w', 5, 0),
      spiel('x', 'w', 1, 0),
      spiel('y', 'w', 1, 0),
      spiel('z', 'w', 1, 0),
    ]);
    const gruppe = tabelle.filter((z) => z.rang === 2).map((z) => fuenf.find((t) => t.id === z.teamId).name);
    assert.deepEqual(gruppe, ['Adler', 'Möwe', 'Zebra']);
  });

  test('alphabetisch nach deutscher Sortierung: Adler, Ätna, Bären', () => {
    const drei = teams(['1', 'Bären'], ['2', 'Ätna'], ['3', 'Adler'], ['4', 'Dachse']);
    const tabelle = berechnen(drei, []);
    assert.deepEqual(tabelle.map((z) => z.teamId), ['3', '2', '1', '4']);
  });

  test('das Alphabet schlägt nie die Leistung: „Adler“ mit weniger Punkten bleibt unter „Zebra“', () => {
    const zwei = teams(['adler', 'Adler'], ['zebra', 'Zebra'], ['c', 'C'], ['d', 'D']);
    const tabelle = berechnen(zwei, [spiel('zebra', 'adler', 1, 0)]);
    assert.ok(tabelle.findIndex((z) => z.teamId === 'zebra') < tabelle.findIndex((z) => z.teamId === 'adler'));
    assert.ok(zeileVon(tabelle, 'zebra').rang < zeileVon(tabelle, 'adler').rang);
  });

  test('vor dem ersten Ergebnis stehen alle Mannschaften gemeinsam auf Platz 1, alphabetisch', () => {
    const tabelle = berechnen(teams(['d', 'Delta'], ['a', 'Alpha'], ['c', 'Charlie'], ['b', 'Bravo']), []);
    assert.deepEqual(tabelle.map((z) => z.rang), [1, 1, 1, 1]);
    assert.deepEqual(tabelle.map((z) => z.teamId), ['a', 'b', 'c', 'd']);
  });
});

describe('Neuberechnung nach Ergebnisänderungen (REQ-09, REQ-13, TC-09, TC-13)', () => {
  test('Korrektur von 2:1 auf 1:1 berechnet die Tabelle vollständig neu', () => {
    const original = spiel('a', 'b', 2, 1);
    const vorher = berechnen(VIER, [original]);
    assert.equal(zeileVon(vorher, 'a').punkte, 3);

    const nachher = berechnen(VIER, [setzeEndstand(original, 1, 1)]);
    const a = zeileVon(nachher, 'a');
    const b = zeileVon(nachher, 'b');
    assert.deepEqual([a.siege, a.unentschieden, a.tore, a.gegentore, a.punkte], [0, 1, 1, 1, 1]);
    assert.deepEqual([b.niederlagen, b.unentschieden, b.tore, b.gegentore, b.punkte], [0, 1, 1, 1, 1]);
    assert.equal(a.rang, b.rang);
  });

  test('ein neu eingetragenes Ergebnis erscheint sofort in Punkten, Toren und Rangfolge', () => {
    const ungewertet = spiel('d', 'a');
    const vorher = berechnen(VIER, [ungewertet]);
    assert.equal(zeileVon(vorher, 'd').punkte, 0);

    const nachher = berechnen(VIER, [setzeEndstand(ungewertet, 2, 1)]);
    assert.equal(nachher[0].teamId, 'd');
    assert.deepEqual([zeileVon(nachher, 'd').tore, zeileVon(nachher, 'd').punkte], [2, 3]);
  });

  test('die übergebenen Listen werden nicht verändert', () => {
    const mannschaften = JSON.parse(JSON.stringify(VIER));
    const spiele = [spiel('a', 'b', 2, 1)];
    const kopieSpiele = JSON.parse(JSON.stringify(spiele));
    berechnen(mannschaften, spiele);
    assert.deepEqual(mannschaften, VIER);
    assert.deepEqual(spiele, kopieSpiele);
  });
});

describe('Vollständiges Turnier mit 8 Mannschaften', () => {
  const acht = teams(...Array.from({ length: 8 }, (_, i) => [`team-${i + 1}`, `Team ${i + 1}`]));
  const spiele = generieren(acht).map((s, i) => setzeEndstand(s, i % 4, (i * 7) % 3));
  const tabelle = berechnen(acht, spiele);

  test('Summen passen zusammen: 56 Einsätze, Tore = Gegentore, Tordifferenz-Summe 0', () => {
    const summe = (feld) => tabelle.reduce((gesamt, zeile) => gesamt + zeile[feld], 0);
    assert.equal(summe('spiele'), 56);
    assert.equal(summe('tore'), summe('gegentore'));
    assert.equal(summe('tordifferenz'), 0);
    for (const zeile of tabelle) {
      assert.equal(zeile.spiele, 7);
      assert.equal(zeile.siege + zeile.unentschieden + zeile.niederlagen, 7);
    }
  });

  test('Punktesumme = 3 je entschiedenem Spiel + 2 je Unentschieden', () => {
    const unentschieden = spiele.filter((s) => s.heimTore === s.gastTore).length;
    const entschieden = spiele.length - unentschieden;
    assert.equal(tabelle.reduce((g, z) => g + z.punkte, 0), 3 * entschieden + 2 * unentschieden);
  });

  test('von oben nach unten nehmen die Punkte nie zu und die Ränge nie ab', () => {
    for (let i = 1; i < tabelle.length; i += 1) {
      assert.ok(tabelle[i - 1].punkte >= tabelle[i].punkte);
      assert.ok(tabelle[i - 1].rang <= tabelle[i].rang);
    }
    assert.equal(tabelle[0].rang, 1);
  });

  test('Domänenanteil von TC-19 (NFR-02): 5 Änderungen mit Neuberechnung dauern zusammen unter 2 Sekunden', () => {
    const start = performance.now();
    let aktuell = spiele;
    for (let i = 0; i < 5; i += 1) {
      aktuell = aktuell.map((s, j) => (j === i ? setzeEndstand(s, 1, 1) : s));
      berechnen(acht, aktuell);
    }
    assert.ok(performance.now() - start < 2000);
  });
});

describe('Datenfehler werden erkannt statt eine falsche Tabelle zu zeigen', () => {
  test('doppelte Mannschafts-IDs', () => {
    assert.throws(() => berechnen([...VIER, { id: 'a', name: 'Noch ein A' }], []), TypeError);
  });

  test('Spiel mit unbekannter Mannschaft', () => {
    assert.throws(() => berechnen(VIER, [spiel('a', 'x', 1, 0)]), TypeError);
  });

  test('nur halb eingetragener Endstand', () => {
    assert.throws(() => berechnen(VIER, [{ ...spiel('a', 'b'), heimTore: 2 }]), {
      name: 'TypeError',
      message: /nur halb eingetragenen Endstand/,
    });
  });

  test('ungültiger gespeicherter Endstand (negativ)', () => {
    assert.throws(() => berechnen(VIER, [{ ...spiel('a', 'b'), heimTore: -1, gastTore: 0 }]), {
      name: 'TypeError',
      message: /ungültigen Endstand/,
    });
  });
});
