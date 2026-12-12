/**
 * Zentrale Konfiguration. Alles, was man bewusst umschalten können soll, lebt hier.
 */

/** Datums-Freischaltung. false = rein sequenziell (Workshop-Demo). */
const DATE_LOCK_ENABLED = false;

const STORAGE_KEY = "adventskalender.state.v1";
const STATE_VERSION = 1;
const TOTAL_DAYS = 24;
const BIG_DAY = 24;
const SPEEDCLICK_TIME_LIMIT_MS = 20000;

/**
 * Feste Kachel-Geometrie des 6-Spalten-Grids (Desktop): 6 Reihen, lückenlos.
 * Position 0 ist die große 2x2-Kachel und trägt immer Türchen 24.
 * Permutiert wird nur die Nummern-Reihenfolge über die Positionen.
 */
const GRID_POSITIONS = [
  { col: 1, row: 1, colSpan: 2, rowSpan: 2 },
  { col: 3, row: 1, colSpan: 2, rowSpan: 1 },
  { col: 5, row: 1, colSpan: 2, rowSpan: 1 },
  { col: 3, row: 2, colSpan: 2, rowSpan: 1 },
  { col: 5, row: 2, colSpan: 2, rowSpan: 1 },
  { col: 1, row: 3, colSpan: 1, rowSpan: 1 },
  { col: 2, row: 3, colSpan: 2, rowSpan: 1 },
  { col: 4, row: 3, colSpan: 1, rowSpan: 1 },
  { col: 5, row: 3, colSpan: 2, rowSpan: 1 },
  { col: 1, row: 4, colSpan: 2, rowSpan: 1 },
  { col: 3, row: 4, colSpan: 1, rowSpan: 1 },
  { col: 4, row: 4, colSpan: 1, rowSpan: 1 },
  { col: 5, row: 4, colSpan: 2, rowSpan: 1 },
  { col: 1, row: 5, colSpan: 1, rowSpan: 1 },
  { col: 2, row: 5, colSpan: 1, rowSpan: 1 },
  { col: 3, row: 5, colSpan: 2, rowSpan: 1 },
  { col: 5, row: 5, colSpan: 1, rowSpan: 1 },
  { col: 6, row: 5, colSpan: 1, rowSpan: 1 },
  { col: 1, row: 6, colSpan: 1, rowSpan: 1 },
  { col: 2, row: 6, colSpan: 1, rowSpan: 1 },
  { col: 3, row: 6, colSpan: 1, rowSpan: 1 },
  { col: 4, row: 6, colSpan: 1, rowSpan: 1 },
  { col: 5, row: 6, colSpan: 1, rowSpan: 1 },
  { col: 6, row: 6, colSpan: 1, rowSpan: 1 }
];

const STATE_LABELS = {
  locked: "verriegelt",
  available: "spielbar",
  solved: "gelöst"
};
