/**
 * TabellenAnsicht (Komponentendiagramm, Präsentation; Issue #30; 06_ui-entwurf.md §2.6).
 *
 * Reine Anzeige der Ligatabelle: Platz | Mannschaft | SP | S | U | N | T | GT | TD | PKT (REQ-13).
 * Ruft keine Aktion am Service auf. Sie erhält die fertig berechneten TabellenZeilen über
 * `zeige(zustand)` vom Startmodul; Sortierung und Ränge kommen unverändert aus dem TabellenRechner.
 */
import { erzeuge } from './dom.js';

const SPALTEN = [
  ['Platz', 'Tabellenplatz'], ['Mannschaft', 'Mannschaft'], ['SP', 'Spiele'], ['S', 'Siege'],
  ['U', 'Unentschieden'], ['N', 'Niederlagen'], ['T', 'Tore'], ['GT', 'Gegentore'],
  ['TD', 'Tordifferenz'], ['PKT', 'Punkte'],
];

/**
 * @param {{wurzel: HTMLElement}} teile
 * @returns {{zeige: (zustand: import('../app/turnier-service.js').Zustand) => void}}
 */
export function erstelleTabellenAnsicht({ wurzel }) {
  const inhalt = wurzel.querySelector('[data-inhalt]');

  function zeige({ turnier, tabelle }) {
    if (!turnier || turnier.mannschaften.length === 0) {
      inhalt.replaceChildren(erzeuge('p', { klasse: 'hinweis', text: 'Die Tabelle erscheint, sobald Mannschaften angelegt sind.' }));
      return;
    }
    const namen = new Map(turnier.mannschaften.map((m) => [m.id, m.name]));
    const kopf = erzeuge('thead', {}, erzeuge('tr', {}, SPALTEN.map(([kurz, lang]) =>
      erzeuge('th', { attribute: { scope: 'col' } }, kurz === lang ? kurz : erzeuge('abbr', { text: kurz, attribute: { title: lang } })))));
    const koerper = erzeuge('tbody', {}, tabelle.map((zeile) => erzeuge('tr', { klasse: zeile.rang === 1 ? 'spitze' : '' }, [
      erzeuge('td', {}, erzeuge('span', { klasse: 'rang', text: String(zeile.rang) })),
      erzeuge('th', { text: namen.get(zeile.teamId), attribute: { scope: 'row' } }),
      erzeuge('td', { text: String(zeile.spiele) }),
      erzeuge('td', { text: String(zeile.siege) }),
      erzeuge('td', { text: String(zeile.unentschieden) }),
      erzeuge('td', { text: String(zeile.niederlagen) }),
      erzeuge('td', { text: String(zeile.tore) }),
      erzeuge('td', { text: String(zeile.gegentore) }),
      erzeuge('td', { text: zeile.tordifferenz > 0 ? `+${zeile.tordifferenz}` : String(zeile.tordifferenz) }),
      erzeuge('td', {}, erzeuge('span', { klasse: 'punkte', text: String(zeile.punkte) })),
    ])));
    const gewertet = turnier.spiele.some((s) => s.heimTore !== null);
    inhalt.replaceChildren(
      erzeuge('div', { klasse: 'tabelle-rahmen' }, erzeuge('table', { klasse: 'ligatabelle' }, [
        erzeuge('caption', { klasse: 'unsichtbar', text: `Ligatabelle ${turnier.name}` }), kopf, koerper,
      ])),
      erzeuge('p', {
        klasse: 'hinweis',
        text: gewertet
          ? 'Sortiert nach Punkten, Tordifferenz und erzielten Toren. Bei vollständigem Gleichstand gleicher Platz, alphabetisch angezeigt.'
          : 'Noch keine Ergebnisse – alle Mannschaften stehen gemeinsam auf Platz 1.',
      }),
    );
  }

  return { zeige };
}
