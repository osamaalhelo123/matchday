// ESLint-Konfiguration (Flat Config) für MatchDay.
// Vorschlag gemäß Coding-Standard §5: nur die empfohlenen Grundregeln von ESLint, keine Plugins.
// Weitere Regeln werden erst nach gemeinsamer Festlegung ergänzt.
import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: ['dist/'],
  },
  js.configs.recommended,
  {
    // App-Code läuft im Browser (Chrome/Edge).
    files: ['src/**/*.js'],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // Tests und Konfigurationsdateien laufen in Node.js.
    files: ['tests/**/*.js', '*.config.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    // Browser-Systemtest (#35): läuft in Node.js, die Prüfschritte in page.evaluate im Browser.
    files: ['tests/system/**/*.mjs'],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
  },
];
