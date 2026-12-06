// Unit-Tests für src/ui/eingabe.js (Issue #29): Ein leeres Feld darf nie als 0 gewertet werden (REQ-08).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { leseTorzahl } from '../../src/ui/eingabe.js';

test('ganze Zahlen werden gelesen, auch mit Leerzeichen am Rand', () => {
  assert.equal(leseTorzahl('2'), 2);
  assert.equal(leseTorzahl(' 0 '), 0);
});

test('ein leeres Feld ergibt null – nie 0', () => {
  assert.equal(leseTorzahl(''), null);
  assert.equal(leseTorzahl('   '), null);
  assert.equal(leseTorzahl(undefined), null);
});

test('negative Zahlen und Kommazahlen werden weitergegeben, damit die Domäne sie mit Meldung abweist', () => {
  assert.equal(leseTorzahl('-1'), -1);
  assert.equal(leseTorzahl('1,5'), 1.5);
  assert.equal(leseTorzahl('1.5'), 1.5);
});

test('Text, der keine Zahl ist, ergibt NaN (wird von der Domäne abgewiesen)', () => {
  assert.ok(Number.isNaN(leseTorzahl('zwei')));
  assert.ok(Number.isNaN(leseTorzahl('2e1')));
});
