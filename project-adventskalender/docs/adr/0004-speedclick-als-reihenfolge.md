# 0004 - Speedclick als Reihenfolge-Spiel mit Zeitlimit

## Status
Akzeptiert

## Kontext
Die Spec verlangt ein Geschicklichkeits-Mini-Game, das per Tastatur bedienbar und fair
sein muss. Reine Reaktionsgeschwindigkeit („so viele Klicks wie möglich") benachteiligt
motorisch eingeschränkte Personen und ist per Tastatur kaum fair messbar.

## Entscheidung
`speedclick` ist ein **Reihenfolge-Spiel**: fünf Elemente müssen in aufsteigender
Reihenfolge angeklickt werden, Zeitlimit 20 s. Ein Fehlklick setzt den Fortschritt auf
null zurück, die Zeit läuft weiter. Der Countdown wird alle 100 ms aktualisiert und über
`aria-live` angesagt.

## Konsequenzen
- Positiv: Die Aufgabe ist per Tab + Enter lösbar und nicht von Reaktionszeit abhängig.
- Positiv: 20 s sind großzügig genug für Tastaturnutzung.
- Positiv: Der Timer wird beim Schließen des Dialogs über ein `game:dispose`-Event
  aufgeräumt — kein weiterlaufender Interval im Hintergrund.
- Negativ: Ein Fehlklick kostet den gesamten Fortschritt; das ist strenger als bei `mc`.
  Bewusst so gewählt, damit die Aufgabe nicht durch Durchprobieren lösbar ist.
