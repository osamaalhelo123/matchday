/**
 * TurnierAnsicht (Komponentendiagramm, Präsentation; Issue #28; 06_ui-entwurf.md §2.3).
 *
 * Formulare für Turnier und Mannschaften. Ruft am TurnierService auf:
 * turnierAnlegen, teamHinzufuegen, teamUmbenennen, teamEntfernen, spielplanErzeugen.
 * Fachregeln prüft die Ansicht nicht selbst – sie zeigt die Meldungen des Service an.
 */
import { erzeuge, versuche, zeigeMeldung } from './dom.js';

const STATUS_TEXT = { vorbereitung: 'Vorbereitung', spielplan_erstellt: 'Spielplan erstellt' };

/**
 * @param {{wurzel: HTMLElement, dialog: HTMLDialogElement, service: import('../app/turnier-service.js').TurnierService, beiAenderung: () => void}} teile
 * @returns {{zeige: (zustand: import('../app/turnier-service.js').Zustand) => void, oeffneNeuesTurnier: () => void}}
 */
export function erstelleTurnierAnsicht({ wurzel, dialog, service, beiAenderung }) {
  const meldung = wurzel.querySelector('[data-meldung]');
  const inhalt = wurzel.querySelector('[data-inhalt]');
  let zustand = null;
  let formularOffen = false;
  let umbenennenId = null;

  function melde(text, art = 'fehler') {
    zeigeMeldung(meldung, text, art);
  }

  /** Führt eine Service-Aktion aus; bei Erfolg Meldung und Neuzeichnen aller Ansichten. */
  function aktion(serviceAufruf, erfolgstext) {
    const ok = versuche(serviceAufruf, (text) => melde(text));
    if (ok) {
      melde(erfolgstext, 'erfolg');
      beiAenderung();
    }
    return ok;
  }

  /** Fragt mit dem Dialog „Vorhandenes Turnier ersetzen?“ nach (D-02). */
  function bestaetigeErsetzen() {
    return new Promise((erledigt) => {
      dialog.returnValue = '';
      dialog.addEventListener('close', () => erledigt(dialog.returnValue === 'ersetzen'), { once: true });
      dialog.showModal();
    });
  }

  /**
   * Erster Versuch ohne Bestätigung. Meldet der Service, dass ein Turnier ersetzt würde,
   * fragt die Ansicht nach und versucht es nur bei „Ersetzen“ erneut (D-02, UC-01 A2).
   */
  async function turnierAnlegen(name) {
    let fehlerCode = null;
    formularOffen = false;
    const ok = versuche(() => service.turnierAnlegen(name), (text, code) => {
      fehlerCode = code;
      if (code !== 'ERSATZ_NICHT_BESTAETIGT') {
        melde(text);
      }
    });
    if (ok) {
      melde(`Turnier „${name.trim()}“ wurde angelegt.`, 'erfolg');
      beiAenderung();
      return;
    }
    formularOffen = true;
    if (fehlerCode !== 'ERSATZ_NICHT_BESTAETIGT') {
      return;
    }
    if (await bestaetigeErsetzen()) {
      formularOffen = false;
      if (!aktion(() => service.turnierAnlegen(name, true), `Turnier „${name.trim()}“ wurde angelegt. Das bisherige Turnier wurde ersetzt.`)) {
        formularOffen = true;
      }
    } else {
      melde('Abgebrochen – das bisherige Turnier bleibt unverändert.', 'hinweis');
    }
  }

  function turnierFormular() {
    const feld = erzeuge('input', { attribute: { id: 'turniername', name: 'turniername', autocomplete: 'off', required: true } });
    return erzeuge('form', {
      klasse: 'formular',
      attribute: { 'aria-label': 'Turnier anlegen' },
      bei: {
        submit: (ereignis) => {
          ereignis.preventDefault();
          turnierAnlegen(feld.value);
        },
      },
    }, [
      erzeuge('label', { text: 'Turniername', attribute: { for: 'turniername' } }),
      erzeuge('div', { klasse: 'zeile' }, [
        feld,
        erzeuge('button', { text: 'Turnier erstellen', klasse: 'knopf knopf-primaer', attribute: { type: 'submit' } }),
      ]),
    ]);
  }

  function mannschaftsZeile(mannschaft, aenderbar) {
    if (umbenennenId === mannschaft.id) {
      const feld = erzeuge('input', {
        attribute: { value: mannschaft.name, 'aria-label': `Neuer Name für ${mannschaft.name}`, autocomplete: 'off' },
      });
      setTimeout(() => feld.focus(), 0);
      return erzeuge('li', { klasse: 'team' }, erzeuge('form', {
        klasse: 'zeile',
        bei: {
          submit: (ereignis) => {
            ereignis.preventDefault();
            // Vor dem Neuzeichnen zurücksetzen, damit die Zeile danach wieder normal erscheint.
            umbenennenId = null;
            if (!aktion(() => service.teamUmbenennen(mannschaft.id, feld.value), 'Mannschaft wurde umbenannt.')) {
              umbenennenId = mannschaft.id;
            }
          },
        },
      }, [
        feld,
        erzeuge('button', { text: 'Speichern', klasse: 'knopf knopf-primaer', attribute: { type: 'submit' } }),
        erzeuge('button', {
          text: 'Abbrechen', klasse: 'knopf', attribute: { type: 'button' },
          bei: { click: () => { umbenennenId = null; zeige(zustand); } },
        }),
      ]));
    }
    return erzeuge('li', { klasse: 'team' }, [
      erzeuge('span', { klasse: 'team-name', text: mannschaft.name }),
      aenderbar && erzeuge('span', { klasse: 'team-aktionen' }, [
        erzeuge('button', {
          text: 'Umbenennen', klasse: 'knopf knopf-klein', attribute: { type: 'button', 'aria-label': `${mannschaft.name} umbenennen` },
          bei: { click: () => { umbenennenId = mannschaft.id; zeige(zustand); } },
        }),
        erzeuge('button', {
          text: 'Entfernen', klasse: 'knopf knopf-klein knopf-gefahr', attribute: { type: 'button', 'aria-label': `${mannschaft.name} entfernen` },
          bei: { click: () => aktion(() => service.teamEntfernen(mannschaft.id), `„${mannschaft.name}“ wurde entfernt.`) },
        }),
      ]),
    ]);
  }

  function mannschaftsBereich(turnier, regeln) {
    const aenderbar = turnier.status === 'vorbereitung';
    const anzahl = turnier.mannschaften.length;
    const genug = anzahl >= regeln.minTeams && anzahl <= regeln.maxTeams;
    const teile = [
      erzeuge('h3', { text: `Mannschaften (${anzahl})` }),
      erzeuge('ul', { klasse: 'teamliste' }, turnier.mannschaften.map((m) => mannschaftsZeile(m, aenderbar))),
    ];
    if (aenderbar) {
      const feld = erzeuge('input', {
        attribute: { id: 'neue-mannschaft', autocomplete: 'off', disabled: anzahl >= regeln.maxTeams },
      });
      teile.push(erzeuge('form', {
        klasse: 'formular',
        bei: {
          submit: (ereignis) => {
            ereignis.preventDefault();
            if (aktion(() => service.teamHinzufuegen(feld.value), `„${feld.value.trim()}“ wurde hinzugefügt.`)) {
              setTimeout(() => wurzel.querySelector('#neue-mannschaft')?.focus(), 0);
            }
          },
        },
      }, [
        erzeuge('label', { text: 'Mannschaft hinzufügen', attribute: { for: 'neue-mannschaft' } }),
        erzeuge('div', { klasse: 'zeile' }, [
          feld,
          erzeuge('button', {
            text: '+ Hinzufügen', klasse: 'knopf knopf-umriss', attribute: { type: 'submit', disabled: anzahl >= regeln.maxTeams },
          }),
        ]),
      ]));
      teile.push(erzeuge('p', {
        klasse: 'hinweis',
        text: genug
          ? `Bereit: ${anzahl} Mannschaften. Nach dem Erzeugen des Spielplans sind keine Änderungen an den Mannschaften mehr möglich.`
          : `Für den Spielplan sind ${regeln.minTeams} bis ${regeln.maxTeams} Mannschaften erforderlich (aktuell: ${anzahl}).`,
      }));
      teile.push(erzeuge('button', {
        text: 'Spielplan erzeugen', klasse: 'knopf knopf-primaer knopf-breit',
        attribute: { type: 'button', disabled: !genug },
        bei: { click: () => aktion(() => service.spielplanErzeugen(), 'Spielplan wurde erzeugt. Du kannst jetzt Ergebnisse eintragen.') },
      }));
    } else {
      teile.push(erzeuge('p', { klasse: 'hinweis', text: 'Mannschaften können nach der Spielplanerstellung nicht mehr geändert werden.' }));
    }
    return teile;
  }

  function zeige(neuerZustand) {
    zustand = neuerZustand;
    const { turnier, ladefehler, regeln } = zustand;
    const teile = [];
    if (ladefehler) {
      teile.push(erzeuge('div', { klasse: 'warnung', attribute: { role: 'alert' } }, [
        erzeuge('strong', { text: 'Gespeicherte Daten konnten nicht geladen werden. ' }),
        ladefehler.message,
        ' Ein neues Turnier ersetzt sie erst nach deiner Bestätigung.',
      ]));
    }
    if (turnier) {
      teile.push(erzeuge('div', { klasse: 'turnier-kopf' }, [
        erzeuge('div', {}, [
          erzeuge('p', { klasse: 'beschriftung', text: 'Aktuelles Turnier' }),
          erzeuge('p', { klasse: 'turnier-name', text: turnier.name }),
        ]),
        erzeuge('span', { klasse: `abzeichen abzeichen-${turnier.status}`, text: STATUS_TEXT[turnier.status] }),
      ]));
      if (!formularOffen) {
        teile.push(erzeuge('button', {
          text: 'Neues Turnier anlegen …', klasse: 'knopf knopf-klein', attribute: { type: 'button' },
          bei: { click: oeffneNeuesTurnier },
        }));
      }
    } else if (!ladefehler) {
      teile.push(erzeuge('p', { klasse: 'hinweis', text: 'Noch kein Turnier. Gib einen Namen ein und erstelle dein Turnier.' }));
    }
    if (!turnier || formularOffen) {
      teile.push(turnierFormular());
    }
    if (turnier) {
      teile.push(...mannschaftsBereich(turnier, regeln));
    }
    inhalt.replaceChildren(...teile);
  }

  /** Öffnet das Formular für ein neues Turnier, z. B. über „Turnier erstellen“ in der Kopfzeile. */
  function oeffneNeuesTurnier() {
    formularOffen = true;
    zeige(zustand);
    wurzel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    wurzel.querySelector('#turniername')?.focus();
  }

  return { zeige, oeffneNeuesTurnier };
}
