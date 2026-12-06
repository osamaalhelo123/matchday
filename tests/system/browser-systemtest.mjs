// Automatisierter Systemtest im Browser (Issue #35, Testfälle TC-01 bis TC-19).
//
// Bedient die laufende App wie ein Mensch über die Oberfläche (Klicks, Eingaben, Neuladen) und
// prüft die sichtbaren Ergebnisse mit Assertions. Jeder Testfall läuft in einem frischen
// Browser-Kontext, also mit leerem localStorage.
//
// Aufruf (zwei Terminals):
//   1. npm run dev                                   (App unter http://127.0.0.1:5173/)
//   2. node tests/system/browser-systemtest.mjs
//
// Voraussetzung: Playwright mit Chromium. Es ist bewusst keine Projektabhängigkeit, damit
// `npm install` klein bleibt; einmalig z. B. `npm install --no-save playwright` und
// `npx playwright install chromium`.
// Umgebungsvariablen: MATCHDAY_URL (Adresse der App), PLAYWRIGHT_MODUL (Pfad zu Playwright).
//
// Nicht Teil von `npm test` (Dateiendung .mjs statt .test.js), weil ein Browser und eine laufende
// App nötig sind. Manuell bleiben: TC-18 in Microsoft Edge und TC-20 (Zeitmessung mit Testperson).
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';

const APP_URL = process.env.MATCHDAY_URL ?? 'http://127.0.0.1:5173/';
const { chromium } = await import(process.env.PLAYWRIGHT_MODUL ?? 'playwright');
const SPEICHER_SCHLUESSEL = 'matchday.turnier.v1';
const ANSICHT = { width: 1366, height: 768 };

const browser = await chromium.launch();
const ergebnisse = [];
const externeAnfragen = [];
const konsolenFehler = [];

// ---------------------------------------------------------------------------------------------
// Hilfsfunktionen für die Bedienung
// ---------------------------------------------------------------------------------------------

/** Frischer Kontext (leerer Speicher), externe Anfragen werden blockiert und protokolliert. */
async function neueSeite() {
  const kontext = await browser.newContext({ viewport: ANSICHT, locale: 'de-DE' });
  await kontext.route('**/*', (anfrage) => {
    const url = anfrage.request().url();
    if (url.startsWith(APP_URL) || url.startsWith('data:')) {
      return anfrage.continue();
    }
    externeAnfragen.push(url);
    return anfrage.abort();
  });
  const seite = await kontext.newPage();
  seite.on('console', (m) => m.type() === 'error' && konsolenFehler.push(m.text()));
  seite.on('pageerror', (e) => konsolenFehler.push(String(e)));
  await seite.goto(APP_URL);
  await seite.locator('#turnier [data-inhalt] *').first().waitFor();
  return { seite, kontext };
}

const text = async (locator) => ((await locator.textContent()) ?? '').trim();
const meldung = (seite) => text(seite.locator('#turnier [data-meldung]'));
const teamNamen = (seite) => seite.locator('#turnier .team-name').allTextContents();
const spielplanInfo = (seite) => text(seite.locator('#spielplan [data-info]'));
const turnierName = (seite) => text(seite.locator('#turnier .turnier-name'));
const knopf = (seite, name) => seite.getByRole('button', { name, exact: true });

async function turnierAnlegen(seite, name) {
  await seite.fill('#turniername', name);
  await knopf(seite, 'Turnier erstellen').click();
}

async function mannschaftenHinzufuegen(seite, ...namen) {
  for (const name of namen) {
    await seite.fill('#neue-mannschaft', name);
    await knopf(seite, '+ Hinzufügen').click();
  }
}

async function turnierMitSpielplan(seite, ...namen) {
  await turnierAnlegen(seite, 'Freitagscup');
  await mannschaftenHinzufuegen(seite, ...namen);
  await knopf(seite, 'Spielplan erzeugen').click();
}

/** Öffnet „Neues Turnier“, gibt den Namen ein und beantwortet die Ersetzen-Frage. */
async function neuesTurnierMitAntwort(seite, name, antwort) {
  await seite.click('#aktion-turnier-erstellen');
  await turnierAnlegen(seite, name);
  const dialog = seite.locator('#ersatz-dialog');
  assert.equal(await dialog.evaluate((d) => d.open), true, 'Ersetzen-Dialog erscheint');
  await dialog.locator(`button[value=${antwort}]`).click();
  // Das close-Ereignis des Dialogs kommt erst im nächsten Task; daher auf die Meldung warten.
  const erwartet = antwort === 'ersetzen'
    ? `Turnier „${name.trim()}“ wurde angelegt. Das bisherige Turnier wurde ersetzt.`
    : 'Abgebrochen – das bisherige Turnier bleibt unverändert.';
  await seite.waitForFunction((t) => document.querySelector('#turnier [data-meldung]').textContent.trim() === t, erwartet);
}

/** Alle Runden durchgehen und die Spiele als { runde, heim, gast } sammeln. */
async function alleSpiele(seite) {
  const reiter = seite.locator('#spielplan .reiter-knopf');
  const spiele = [];
  for (let i = 0; i < await reiter.count(); i += 1) {
    await reiter.nth(i).click();
    for (const zeile of await seite.locator('#spielplan .spiel').all()) {
      spiele.push({
        runde: i + 1,
        heim: await text(zeile.locator('.mannschaft-heim')),
        gast: await text(zeile.locator('.mannschaft-gast')),
      });
    }
  }
  return spiele;
}

/** Sucht das Spiel zwischen a und b (egal ob Heim oder Gast) und trägt die Tore aus Sicht von a ein. */
async function ergebnis(seite, a, b, toreA, toreB) {
  const reiter = seite.locator('#spielplan .reiter-knopf');
  for (let i = 0; i < await reiter.count(); i += 1) {
    await reiter.nth(i).click();
    for (const zeile of await seite.locator('#spielplan .spiel').all()) {
      const heim = await text(zeile.locator('.mannschaft-heim'));
      const gast = await text(zeile.locator('.mannschaft-gast'));
      if ((heim === a && gast === b) || (heim === b && gast === a)) {
        const [h, g] = heim === a ? [toreA, toreB] : [toreB, toreA];
        await zeile.locator('input').nth(0).fill(String(h));
        await zeile.locator('input').nth(1).fill(String(g));
        await zeile.locator('button').click();
        return seite.locator(`#spielplan .spiel[data-spiel-id="${await zeile.getAttribute('data-spiel-id')}"]`);
      }
    }
  }
  throw new Error(`Spiel ${a} – ${b} nicht gefunden`);
}

/** Ligatabelle als Zeilen [Platz, Mannschaft, SP, S, U, N, T, GT, TD, PKT]. */
async function tabelle(seite) {
  return seite.locator('#tabelle tbody tr').evaluateAll((zeilen) =>
    zeilen.map((z) => [...z.children].map((zelle) => zelle.textContent.trim())));
}

async function tabellenKopf(seite) {
  return seite.locator('#tabelle thead th').allTextContents();
}

// Endstände für das Turnier mit 5 Mannschaften (wie im Integrationstest und in TL-20):
// zwei Punktgleichstände, die über die Tordifferenz aufgelöst werden.
const FUENF = ['Team Rot', 'Team Blau', 'Team Grün', 'Team Gelb', 'Team Weiß'];
const ERGEBNISSE_FUENF = [
  ['Team Rot', 'Team Blau', 2, 0], ['Team Rot', 'Team Grün', 1, 1], ['Team Rot', 'Team Gelb', 0, 1],
  ['Team Rot', 'Team Weiß', 3, 0], ['Team Blau', 'Team Grün', 4, 0], ['Team Blau', 'Team Gelb', 1, 1],
  ['Team Blau', 'Team Weiß', 2, 2], ['Team Grün', 'Team Gelb', 2, 1], ['Team Grün', 'Team Weiß', 0, 0],
  ['Team Gelb', 'Team Weiß', 1, 0],
];
const TABELLE_FUENF = [
  ['1', 'Team Rot', '4', '2', '1', '1', '6', '2', '+4', '7'],
  ['2', 'Team Gelb', '4', '2', '1', '1', '4', '3', '+1', '7'],
  ['3', 'Team Blau', '4', '1', '2', '1', '7', '5', '+2', '5'],
  ['4', 'Team Grün', '4', '1', '2', '1', '3', '6', '-3', '5'],
  ['5', 'Team Weiß', '4', '0', '2', '2', '2', '6', '-4', '2'],
];

// ---------------------------------------------------------------------------------------------
// Ablauf
// ---------------------------------------------------------------------------------------------

async function testfall(id, titel, ablauf) {
  let kontext;
  try {
    const neu = await neueSeite();
    kontext = neu.kontext;
    await ablauf(neu.seite, kontext);
    ergebnisse.push({ id, ok: true });
    console.log(`ok     ${id}  ${titel}`);
  } catch (fehler) {
    ergebnisse.push({ id, ok: false });
    const details = 'actual' in fehler
      ? `erwartet ${JSON.stringify(fehler.expected)}, erhalten ${JSON.stringify(fehler.actual)}`
      : String(fehler.message).split('\n').slice(0, 3).join(' | ');
    console.log(`FEHLER ${id}  ${titel}\n         ${details}`);
  } finally {
    await kontext?.close();
  }
}

await testfall('TC-01', 'Turnier anlegen; Ersetzen nur nach Bestätigung, Abbrechen behält das Turnier', async (seite) => {
  await turnierAnlegen(seite, '   ');
  assert.equal(await meldung(seite), 'Bitte gib einen Turniernamen ein.');
  assert.equal(await seite.locator('#turnier .turnier-name').count(), 0);

  await turnierAnlegen(seite, '  Freitagscup ');
  assert.equal(await turnierName(seite), 'Freitagscup');
  await mannschaftenHinzufuegen(seite, 'Team Rot');

  await neuesTurnierMitAntwort(seite, 'Hallencup', 'abbrechen');
  assert.equal(await turnierName(seite), 'Freitagscup');
  assert.deepEqual(await teamNamen(seite), ['Team Rot']);

  await neuesTurnierMitAntwort(seite, 'Hallencup', 'ersetzen');
  assert.equal(await turnierName(seite), 'Hallencup');
  assert.deepEqual(await teamNamen(seite), []);
  const gespeichert = JSON.parse(await seite.evaluate((s) => localStorage.getItem(s), SPEICHER_SCHLUESSEL));
  assert.deepEqual([gespeichert.turnier.id, gespeichert.turnier.name], ['turnier-002', 'Hallencup']);
});

await testfall('TC-02', 'Teamnamen werden getrimmt; Duplikat (andere Schreibweise) und leerer Name abgewiesen', async (seite) => {
  await turnierAnlegen(seite, 'Freitagscup');
  await mannschaftenHinzufuegen(seite, '  Team Rot  ');
  assert.deepEqual(await teamNamen(seite), ['Team Rot']);
  await mannschaftenHinzufuegen(seite, '  team ROT ');
  assert.equal(await meldung(seite), 'Eine Mannschaft mit dem Namen „team ROT“ gibt es bereits.');
  await mannschaftenHinzufuegen(seite, '   ');
  assert.equal(await meldung(seite), 'Bitte gib einen Mannschaftsnamen ein.');
  assert.deepEqual(await teamNamen(seite), ['Team Rot']);
});

await testfall('TC-03', 'Umbenennen vor dem Spielplan; Namensregeln gelten auch hier', async (seite) => {
  await turnierAnlegen(seite, 'Freitagscup');
  await mannschaftenHinzufuegen(seite, 'Team Rot', 'Team Gelb');
  await seite.click('button[aria-label="Team Gelb umbenennen"]');
  await seite.locator('#turnier .team form input').fill('  Team Weiß ');
  await seite.locator('#turnier .team form button[type=submit]').click();
  assert.deepEqual(await teamNamen(seite), ['Team Rot', 'Team Weiß']);

  await seite.click('button[aria-label="Team Weiß umbenennen"]');
  await seite.locator('#turnier .team form input').fill('TEAM ROT');
  await seite.locator('#turnier .team form button[type=submit]').click();
  assert.equal(await meldung(seite), 'Eine Mannschaft mit dem Namen „TEAM ROT“ gibt es bereits.');
  await seite.locator('#turnier .team form').getByRole('button', { name: 'Abbrechen' }).click();
  assert.deepEqual(await teamNamen(seite), ['Team Rot', 'Team Weiß']);
});

await testfall('TC-04', 'Mannschaft vor dem Spielplan entfernen', async (seite) => {
  await turnierAnlegen(seite, 'Freitagscup');
  await mannschaftenHinzufuegen(seite, 'Team Rot', 'Team Blau', 'Team Grün');
  await seite.click('button[aria-label="Team Blau entfernen"]');
  assert.deepEqual(await teamNamen(seite), ['Team Rot', 'Team Grün']);
  await seite.reload();
  assert.deepEqual(await teamNamen(seite), ['Team Rot', 'Team Grün']);
});

await testfall('TC-05', 'Spielplan erst ab 4 Mannschaften; höchstens 8, die neunte ist nicht eingebbar', async (seite) => {
  await turnierAnlegen(seite, 'Freitagscup');
  await mannschaftenHinzufuegen(seite, 'A', 'B', 'C');
  assert.equal(await knopf(seite, 'Spielplan erzeugen').isEnabled(), false);
  await mannschaftenHinzufuegen(seite, 'D');
  assert.equal(await knopf(seite, 'Spielplan erzeugen').isEnabled(), true);
  await mannschaftenHinzufuegen(seite, 'E', 'F', 'G', 'H');
  assert.equal((await teamNamen(seite)).length, 8);
  assert.equal(await knopf(seite, '+ Hinzufügen').isEnabled(), false);
  assert.equal(await seite.locator('#neue-mannschaft').isEnabled(), false);
  assert.equal(await knopf(seite, 'Spielplan erzeugen').isEnabled(), true);
});

await testfall('TC-06', 'Spielplan: 4→6 Spiele/3 Runden, 5→10/5 mit Spielfrei, 8→28/7; jede Paarung genau einmal', async (seite, kontext) => {
  const faelle = [
    [['A', 'B', 'C', 'D'], '4 Mannschaften · 3 Runden · 0 von 6 Spielen gewertet', 6],
    [FUENF, '5 Mannschaften · 5 Runden · 0 von 10 Spielen gewertet', 10],
    [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], '8 Mannschaften · 7 Runden · 0 von 28 Spielen gewertet', 28],
  ];
  for (const [namen, info, anzahl] of faelle) {
    const aktuelle = await kontext.newPage();
    await aktuelle.goto(APP_URL);
    await aktuelle.evaluate(() => localStorage.clear());
    await aktuelle.reload();
    await turnierMitSpielplan(aktuelle, ...namen);
    assert.equal(await spielplanInfo(aktuelle), info);
    const spiele = await alleSpiele(aktuelle);
    assert.equal(spiele.length, anzahl);
    const paarungen = new Set(spiele.map((s) => [s.heim, s.gast].sort().join('|')));
    assert.equal(paarungen.size, anzahl, 'keine Paarung doppelt');
    for (const runde of new Set(spiele.map((s) => s.runde))) {
      const teams = spiele.filter((s) => s.runde === runde).flatMap((s) => [s.heim, s.gast]);
      assert.equal(new Set(teams).size, teams.length, `Runde ${runde}: kein Team doppelt`);
    }
    if (namen.length === 5) {
      const reiter = aktuelle.locator('#spielplan .reiter-knopf');
      for (let i = 0; i < 5; i += 1) {
        await reiter.nth(i).click();
        assert.match(await text(aktuelle.locator('#spielplan .hinweis')), new RegExp(`^Spielfrei in Runde ${i + 1}: Team`));
      }
    }
    await aktuelle.close();
  }
  await seite.close();
});

await testfall('TC-07', 'Spielplan nach Runden: Reiter je Runde, Auswahl wechselt die angezeigten Spiele', async (seite) => {
  await turnierMitSpielplan(seite, ...FUENF);
  const reiter = seite.locator('#spielplan .reiter-knopf');
  assert.deepEqual(await reiter.allTextContents(), ['Runde 1', 'Runde 2', 'Runde 3', 'Runde 4', 'Runde 5']);
  assert.equal(await reiter.nth(0).getAttribute('aria-pressed'), 'true');
  const runde1 = await seite.locator('#spielplan .spielliste').textContent();
  await reiter.nth(2).click();
  assert.equal(await reiter.nth(2).getAttribute('aria-pressed'), 'true');
  assert.equal(await reiter.nth(0).getAttribute('aria-pressed'), 'false');
  assert.notEqual(await seite.locator('#spielplan .spielliste').textContent(), runde1);
  assert.equal(await seite.locator('#spielplan .spiel').count(), 2);
});

await testfall('TC-08', 'Ergebnis 0:0 gültig; −1, 1,5 und leeres Feld werden abgewiesen, nichts gespeichert', async (seite) => {
  await turnierMitSpielplan(seite, 'A', 'B', 'C', 'D');
  const zeile = seite.locator('#spielplan .spiel').first();
  const spielId = await zeile.getAttribute('data-spiel-id');
  for (const [heim, gast] of [['-1', '2'], ['1.5', '0'], ['', '1']]) {
    await zeile.locator('input').nth(0).fill(heim);
    await zeile.locator('input').nth(1).fill(gast);
    await zeile.locator('button').click();
    assert.equal(await text(zeile.locator('.meldung-zeile')), 'Bitte gib für beide Mannschaften eine ganze Zahl ab 0 ein.');
    assert.equal(await text(zeile.locator('.status')), 'Noch kein Ergebnis');
  }
  const gespeichert = JSON.parse(await seite.evaluate((s) => localStorage.getItem(s), SPEICHER_SCHLUESSEL));
  assert.equal(gespeichert.turnier.spiele.find((s) => s.id === spielId).heimTore, null);

  await zeile.locator('input').nth(0).fill('0');
  await zeile.locator('input').nth(1).fill('0');
  await zeile.locator('button').click();
  const neu = seite.locator(`#spielplan .spiel[data-spiel-id="${spielId}"]`);
  assert.equal(await text(neu.locator('.meldung-zeile')), 'Gespeichert: 0 : 0');
  assert.equal(await text(neu.locator('.status')), 'Endstand 0 : 0');
  assert.equal(await text(neu.locator('button')), 'Korrigieren');
});

await testfall('TC-09', 'Korrektur 2:1 → 1:1 ersetzt das Ergebnis, die Tabelle wird neu berechnet', async (seite) => {
  await turnierMitSpielplan(seite, 'Adler', 'Bären', 'Cobras', 'Dachse');
  await ergebnis(seite, 'Adler', 'Bären', 2, 1);
  assert.deepEqual((await tabelle(seite))[0], ['1', 'Adler', '1', '1', '0', '0', '2', '1', '+1', '3']);
  const zeile = await ergebnis(seite, 'Adler', 'Bären', 1, 1);
  assert.equal(await text(zeile.locator('.status')), 'Endstand 1 : 1');
  const zeilen = await tabelle(seite);
  assert.deepEqual(zeilen.find((z) => z[1] === 'Adler'), ['1', 'Adler', '1', '0', '1', '0', '1', '1', '0', '1']);
  assert.deepEqual(zeilen.find((z) => z[1] === 'Bären'), ['1', 'Bären', '1', '0', '1', '0', '1', '1', '0', '1']);
});

await testfall('TC-10/11/12', '5 Mannschaften, alle 10 Ergebnisse: Spalten, Werte, Punkte 3/1/0, Gleichstand über TD', async (seite) => {
  await turnierMitSpielplan(seite, ...FUENF);
  assert.deepEqual(await tabellenKopf(seite), ['Platz', 'Mannschaft', 'SP', 'S', 'U', 'N', 'T', 'GT', 'TD', 'PKT']);
  for (const [a, b, ta, tb] of ERGEBNISSE_FUENF) {
    await ergebnis(seite, a, b, ta, tb);
  }
  assert.equal(await spielplanInfo(seite), '5 Mannschaften · 5 Runden · 10 von 10 Spielen gewertet');
  assert.deepEqual(await tabelle(seite), TABELLE_FUENF);
  assert.equal(await seite.locator('#tabelle tbody tr.spitze').count(), 1);
});

await testfall('TC-12', 'Gleichstand: gemeinsamer Rang (Wettbewerbsrang) und alphabetische Reihenfolge', async (seite) => {
  await turnierMitSpielplan(seite, 'Zebras', 'Bären', 'Ätna', 'Adler');
  assert.deepEqual((await tabelle(seite)).map((z) => [z[0], z[1]]), [['1', 'Adler'], ['1', 'Ätna'], ['1', 'Bären'], ['1', 'Zebras']]);
  await ergebnis(seite, 'Adler', 'Zebras', 1, 0);
  assert.deepEqual((await tabelle(seite)).map((z) => [z[0], z[1]]), [['1', 'Adler'], ['2', 'Ätna'], ['2', 'Bären'], ['4', 'Zebras']]);
});

await testfall('TC-13', 'Tabelle aktualisiert sich sofort nach jedem gespeicherten Ergebnis (ohne Neuladen)', async (seite) => {
  await turnierMitSpielplan(seite, 'A', 'B', 'C', 'D');
  assert.deepEqual((await tabelle(seite)).map((z) => z[9]), ['0', '0', '0', '0']);
  await ergebnis(seite, 'A', 'B', 3, 0);
  assert.deepEqual((await tabelle(seite))[0], ['1', 'A', '1', '1', '0', '0', '3', '0', '+3', '3']);
  await ergebnis(seite, 'C', 'D', 1, 1);
  assert.deepEqual((await tabelle(seite)).map((z) => [z[1], z[9]]), [['A', '3'], ['C', '1'], ['D', '1'], ['B', '0']]);
});

await testfall('TC-14', 'Neuladen (F5) stellt alles wieder her; beschädigte Daten bleiben bis zum Ersetzen erhalten', async (seite) => {
  await turnierMitSpielplan(seite, ...FUENF);
  for (const [a, b, ta, tb] of ERGEBNISSE_FUENF) {
    await ergebnis(seite, a, b, ta, tb);
  }
  const roh = await seite.evaluate((s) => localStorage.getItem(s), SPEICHER_SCHLUESSEL);
  await seite.reload();
  assert.equal(await turnierName(seite), 'Freitagscup');
  assert.equal(await spielplanInfo(seite), '5 Mannschaften · 5 Runden · 10 von 10 Spielen gewertet');
  assert.deepEqual(await tabelle(seite), TABELLE_FUENF);
  assert.deepEqual(await seite.evaluate(() => Object.keys(localStorage)), [SPEICHER_SCHLUESSEL]);
  assert.equal(JSON.parse(roh).schemaVersion, 1);

  await seite.evaluate((s) => localStorage.setItem(s, '{ kaputt'), SPEICHER_SCHLUESSEL);
  await seite.reload();
  assert.match(await text(seite.locator('#turnier .warnung')), /^Gespeicherte Daten konnten nicht geladen werden\./);
  await neuesTurnierMitAntwort(seite, 'Hallencup', 'abbrechen');
  assert.equal(await seite.evaluate((s) => localStorage.getItem(s), SPEICHER_SCHLUESSEL), '{ kaputt');
  await neuesTurnierMitAntwort(seite, 'Hallencup', 'ersetzen');
  await seite.reload();
  assert.equal(await turnierName(seite), 'Hallencup');
  assert.equal(await seite.locator('#turnier .warnung').count(), 0);
});

await testfall('TC-15', 'Nach dem Spielplan keine Teamänderung mehr möglich', async (seite) => {
  await turnierMitSpielplan(seite, 'A', 'B', 'C', 'D');
  assert.equal(await seite.locator('#turnier .team-aktionen').count(), 0);
  assert.equal(await seite.locator('#neue-mannschaft').count(), 0);
  assert.equal(await knopf(seite, 'Spielplan erzeugen').count(), 0);
  assert.equal(await text(seite.locator('#turnier .hinweis').last()),
    'Mannschaften können nach der Spielplanerstellung nicht mehr geändert werden.');
  assert.deepEqual(await teamNamen(seite), ['A', 'B', 'C', 'D']);
});

await testfall('TC-16', 'Alle Bereiche ohne Anmeldung erreichbar', async (seite) => {
  assert.equal(await seite.locator('input[type=password]').count(), 0);
  assert.equal(await seite.getByText(/anmelden|login|passwort/i).count(), 0);
  for (const [link, bereich] of [['Turnier', '#turnier'], ['Spielplan & Ergebnisse', '#spielplan'], ['Ligatabelle', '#tabelle'], ['Übersicht', '#uebersicht']]) {
    await seite.locator('.navigation').getByRole('link', { name: link, exact: true }).click();
    assert.equal(new URL(seite.url()).hash, bereich);
    assert.equal(await seite.locator(bereich).isVisible(), true);
  }
  await turnierAnlegen(seite, 'Freitagscup');
  assert.equal(await turnierName(seite), 'Freitagscup');
});

await testfall('TC-17', 'Ablauf ohne Internet: offline bedienbar, keine Anfragen an fremde Server', async (seite, kontext) => {
  await kontext.setOffline(true);
  await turnierMitSpielplan(seite, 'A', 'B', 'C', 'D');
  await ergebnis(seite, 'A', 'B', 2, 0);
  assert.deepEqual((await tabelle(seite))[0].slice(1), ['A', '1', '1', '0', '0', '2', '0', '+2', '3']);
  await kontext.setOffline(false);
  await seite.reload();
  assert.deepEqual((await tabelle(seite))[0].slice(1), ['A', '1', '1', '0', '0', '2', '0', '+2', '3']);
  assert.deepEqual(externeAnfragen, []);
});

await testfall('TC-18 (Chromium)', '1366×768: 8 Mannschaften und volle Tabelle ohne horizontales Scrollen', async (seite) => {
  await turnierMitSpielplan(seite, 'Adler', 'Bären', 'Cobras', 'Dachse', 'Elche', 'Füchse', 'Geier', 'Haie');
  const [gesamt, sichtbar] = await seite.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  assert.ok(gesamt <= sichtbar, `scrollWidth ${gesamt} > clientWidth ${sichtbar}`);
  for (const bereich of ['#turnier', '#spielplan', '#tabelle']) {
    const box = await seite.locator(bereich).boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= ANSICHT.width, `${bereich} passt in die Breite`);
  }
  assert.equal((await tabelle(seite)).length, 8);
});

const messungen = [];
await testfall('TC-19', '8 Mannschaften: Tabelle nach jedem der 28 Ergebnisse in höchstens 2 s aktualisiert', async (seite) => {
  await turnierMitSpielplan(seite, 'Adler', 'Bären', 'Cobras', 'Dachse', 'Elche', 'Füchse', 'Geier', 'Haie');
  const reiter = seite.locator('#spielplan .reiter-knopf');
  let gewertet = 0;
  for (let r = 0; r < await reiter.count(); r += 1) {
    await reiter.nth(r).click();
    for (let i = 0; i < await seite.locator('#spielplan .spiel').count(); i += 1) {
      // Gemessen wird im Browser: Klick auf „Speichern“ bis die neu berechnete Tabelle im DOM steht
      // (Prüfen, Speichern in localStorage, Tabelle berechnen, alle Ansichten neu zeichnen).
      const dauer = await seite.locator('#spielplan .spiel').nth(i).evaluate((zeile) => {
        const [heim, gast] = zeile.querySelectorAll('input');
        heim.value = '2';
        gast.value = '1';
        const start = performance.now();
        zeile.querySelector('button').click();
        return performance.now() - start;
      });
      gewertet += 1;
      const summeSpiele = await seite.locator('#tabelle tbody tr').evaluateAll((zeilen) =>
        zeilen.reduce((summe, z) => summe + Number(z.children[2].textContent), 0));
      assert.equal(summeSpiele, gewertet * 2, 'Tabelle enthält das neue Ergebnis');
      messungen.push(dauer);
    }
  }
  assert.equal(messungen.length, 28);
  assert.ok(Math.max(...messungen) <= 2000, `Maximum ${Math.max(...messungen)} ms`);
});

await testfall('Gesamt', 'Keine JavaScript-Fehler und keine externen Anfragen während aller Testfälle', async () => {
  assert.deepEqual(konsolenFehler, []);
  assert.deepEqual(externeAnfragen, []);
});

await browser.close();

const fehlgeschlagen = ergebnisse.filter((e) => !e.ok);
console.log(`\n${ergebnisse.length - fehlgeschlagen.length} von ${ergebnisse.length} Testfällen bestanden`
  + `${fehlgeschlagen.length ? ` – fehlgeschlagen: ${fehlgeschlagen.map((e) => e.id).join(', ')}` : ''}.`);
if (messungen.length) {
  const sortiert = [...messungen].sort((a, b) => a - b);
  console.log(`TC-19: Klick auf „Speichern“ bis aktualisierte Tabelle: `
    + `Median ${sortiert[Math.floor(sortiert.length / 2)].toFixed(0)} ms, Maximum ${sortiert.at(-1).toFixed(0)} ms.`);
}
process.exitCode = fehlgeschlagen.length ? 1 : 0;
