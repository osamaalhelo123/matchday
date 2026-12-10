/**
 * SpielplanAnsicht (Komponentendiagramm, Präsentation; Issue #29; 06_ui-entwurf.md §2.4/§2.5).
 *
 * Zeigt die Spiele nach Spielrunden und erfasst bzw. korrigiert Endstände direkt beim Spiel.
 * Ruft am TurnierService nur `ergebnisSetzen(spielId, heimTore, gastTore)` auf.
 * Erzeugt den Spielplan nicht selbst – das macht die TurnierAnsicht über den Service.
 */
import { erzeuge, versuche, zeigeMeldung } from './dom.js';
import { leseTorzahl } from './eingabe.js';

/**
 * @param {{wurzel: HTMLElement, service: import('../app/turnier-service.js').TurnierService, beiAenderung: () => void}} teile
 * @returns {{zeige: (zustand: import('../app/turnier-service.js').Zustand) => void}}
 */
export function erstelleSpielplanAnsicht({ wurzel, service, beiAenderung }) {
  const inhalt = wurzel.querySelector('[data-inhalt]');
  const info = wurzel.querySelector('[data-info]');
  let gewaehlteRunde = 1;
  let erfolg = null; // { spielId, text } – wird nach dem Neuzeichnen beim Spiel angezeigt

  function spielZeile(spiel, namen) {
    const heimName = namen.get(spiel.heimTeamId);
    const gastName = namen.get(spiel.gastTeamId);
    const gewertet = spiel.heimTore !== null;
    const zeilenMeldung = erzeuge('p', { klasse: 'meldung meldung-zeile', attribute: { role: 'status', 'aria-live': 'polite' } });
    zeigeMeldung(zeilenMeldung, erfolg?.spielId === spiel.id ? erfolg.text : '', 'erfolg');

    const torfeld = (wert, name) => erzeuge('input', {
      klasse: 'torfeld',
      attribute: {
        type: 'number', min: 0, step: 1, inputmode: 'numeric',
        value: wert === null ? '' : wert, 'aria-label': `Tore ${name}`,
      },
    });
    const heimFeld = torfeld(spiel.heimTore, heimName);
    const gastFeld = torfeld(spiel.gastTore, gastName);

    return erzeuge('li', { klasse: 'spiel', attribute: { 'data-spiel-id': spiel.id } }, [
      erzeuge('form', {
        klasse: 'spiel-formular',
        // novalidate: Die eingebaute Browser-Prüfung (min/step) würde −1 oder 1,5 schon vor dem
        // Absenden mit einer kurzen Blase blockieren. So prüft immer die App und zeigt die feste
        // Meldung am Spiel (REQ-08, UC-10, Befund F-01).
        attribute: { 'aria-label': `Ergebnis ${heimName} gegen ${gastName}`, novalidate: true },
        bei: {
          submit: (ereignis) => {
            ereignis.preventDefault();
            const heimTore = leseTorzahl(heimFeld.value);
            const gastTore = leseTorzahl(gastFeld.value);
            const ok = versuche(
              () => service.ergebnisSetzen(spiel.id, heimTore, gastTore),
              (text) => zeigeMeldung(zeilenMeldung, text, 'fehler'),
            );
            if (ok) {
              erfolg = { spielId: spiel.id, text: `Gespeichert: ${heimTore} : ${gastTore}` };
              beiAenderung();
            }
          },
        },
      }, [
        erzeuge('span', { klasse: 'mannschaft mannschaft-heim', text: heimName }),
        erzeuge('span', { klasse: 'tore' }, [heimFeld, erzeuge('span', { text: ':', attribute: { 'aria-hidden': 'true' } }), gastFeld]),
        erzeuge('span', { klasse: 'mannschaft mannschaft-gast', text: gastName }),
        erzeuge('span', {
          klasse: gewertet ? 'status status-gewertet' : 'status',
          text: gewertet ? `Endstand ${spiel.heimTore} : ${spiel.gastTore}` : 'Noch kein Ergebnis',
        }),
        erzeuge('button', {
          text: gewertet ? 'Korrigieren' : 'Speichern',
          klasse: gewertet ? 'knopf knopf-umriss' : 'knopf knopf-primaer',
          attribute: { type: 'submit' },
        }),
      ]),
      zeilenMeldung,
    ]);
  }

  function zeige(zustand) {
    const { turnier } = zustand;
    if (!turnier || turnier.status !== 'spielplan_erstellt') {
      info.textContent = '';
      inhalt.replaceChildren(erzeuge('p', {
        klasse: 'hinweis',
        text: 'Noch kein Spielplan. Lege im Bereich „Turnier“ 4 bis 8 Mannschaften an und klicke auf „Spielplan erzeugen“.',
      }));
      erfolg = null;
      return;
    }

    const namen = new Map(turnier.mannschaften.map((m) => [m.id, m.name]));
    const runden = [...new Set(turnier.spiele.map((s) => s.runde))].sort((a, b) => a - b);
    if (!runden.includes(gewaehlteRunde)) {
      gewaehlteRunde = runden[0];
    }
    const gewertet = turnier.spiele.filter((s) => s.heimTore !== null).length;
    info.textContent = `${turnier.mannschaften.length} Mannschaften · ${runden.length} Runden · ${gewertet} von ${turnier.spiele.length} Spielen gewertet`;

    const reiter = erzeuge('div', { klasse: 'reiter', attribute: { role: 'group', 'aria-label': 'Spielrunde wählen' } },
      runden.map((runde) => erzeuge('button', {
        text: `Runde ${runde}`,
        klasse: 'reiter-knopf',
        attribute: { type: 'button', 'aria-pressed': runde === gewaehlteRunde ? 'true' : 'false' },
        bei: { click: () => { gewaehlteRunde = runde; erfolg = null; zeige(zustand); } },
      })));

    const spieleDerRunde = turnier.spiele.filter((s) => s.runde === gewaehlteRunde);
    const spielend = new Set(spieleDerRunde.flatMap((s) => [s.heimTeamId, s.gastTeamId]));
    const spielfrei = turnier.mannschaften.filter((m) => !spielend.has(m.id));

    inhalt.replaceChildren(
      reiter,
      erzeuge('ul', { klasse: 'spielliste', attribute: { 'aria-label': `Spiele der Runde ${gewaehlteRunde}` } },
        spieleDerRunde.map((spiel) => spielZeile(spiel, namen))),
      spielfrei.length > 0 && erzeuge('p', { klasse: 'hinweis', text: `Spielfrei in Runde ${gewaehlteRunde}: ${spielfrei.map((m) => m.name).join(', ')}` }),
    );
    erfolg = null;
  }

  return { zeige };
}
