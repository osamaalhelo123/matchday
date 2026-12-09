// Prüft das Projektgerüst (#23) gegen die Vorgaben aus docs/design/07_startweg.md §4.
// Diese Tests brauchen keine installierten npm-Pakete und laufen mit "npm test".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import viteKonfiguration from '../../vite.config.js';

const paketText = await readFile(new URL('../../package.json', import.meta.url), 'utf8');
const paket = JSON.parse(paketText);
const indexHtml = await readFile(new URL('../../src/index.html', import.meta.url), 'utf8');

test('package.json nutzt ES-Module und enthält die Skripte dev, test und lint', () => {
  assert.equal(paket.type, 'module');
  assert.equal(paket.scripts.dev, 'vite');
  assert.match(paket.scripts.test, /^node --test /);
  assert.equal(paket.scripts.lint, 'eslint .');
});

test('Vite stellt die App aus dem Ordner src/ bereit', () => {
  assert.equal(viteKonfiguration.root, 'src');
});

test('Vite nutzt die feste Adresse 127.0.0.1:5173 und weicht nicht auf einen anderen Port aus', () => {
  assert.equal(viteKonfiguration.server.host, '127.0.0.1');
  assert.equal(viteKonfiguration.server.port, 5173);
  assert.equal(viteKonfiguration.server.strictPort, true);
});

test('index.html lädt das Startmodul als ES-Modul', () => {
  assert.match(indexHtml, /<script type="module" src="\.\/main\.js"><\/script>/);
});

test('index.html lädt keine externen Dateien (keine CDNs, Online-Schriften oder -Bilder)', () => {
  assert.doesNotMatch(indexHtml, /(src|href)="(https?:)?\/\//);
});
