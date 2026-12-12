# 0002 - Feste Grid-Geometrie, permutierte Nummern

## Status
Akzeptiert

## Kontext
Die Spec fordert ein unregelmäßiges 24er-Grid mit zufälliger Nummern-Anordnung und
Türchen 24 als größter Kachel. Zwei Umsetzungen waren denkbar:
(a) Kachelgrößen ebenfalls zufällig erzeugen, (b) feste, handkuratierte Geometrie und nur
die Nummern-Reihenfolge permutieren.

## Entscheidung
Variante (b): `GRID_POSITIONS` in `config.js` beschreibt 24 feste Positionen im
6-Spalten-Raster (lückenlos, 6 Reihen). Position 0 ist die 2×2-Kachel und trägt immer
Türchen 24. Permutiert wird ausschließlich die Zuordnung Nummer → Position.

## Konsequenzen
- Positiv: Layout ist immer lückenlos und optisch ausbalanciert — zufällige Größen hätten
  Löcher und unruhige Kanten erzeugt.
- Positiv: Türchen 24 bleibt garantiert der größte und prominenteste Platz.
- Positiv: Mobile-Umschaltung ist rein CSS-seitig möglich (3 Spalten, 2×2 für Türchen 24).
- Negativ: Die Geometrie ist nicht beliebig erweiterbar — bei einer anderen Türchenzahl
  müsste `GRID_POSITIONS` angepasst werden.
