// Vite dient in MatchDay nur als lokaler Entwicklungsserver für die statischen Dateien in src/
// (ADR-03, docs/design/07_startweg.md §4). Es gibt keinen Server, der Turniere speichert oder berechnet.
//
// Warum eine feste Adresse? Der Browser trennt localStorage nach Origin (Protokoll + Host + Port).
// Würde Vite bei belegtem Port still auf 5174 ausweichen, wäre das gespeicherte Turnier scheinbar weg.
// Mit strictPort bricht Vite stattdessen mit einer Fehlermeldung ab.
//
// Bewusst ein einfaches Objekt ohne Import aus 'vite', damit der Konfigurationstest
// (tests/unit/projekt-konfiguration.test.js) auch ohne installierte Pakete laufen kann.
export default {
  root: 'src',
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
};
