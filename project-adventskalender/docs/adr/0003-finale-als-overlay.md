# 0003 - Finale als eigenes Overlay statt Dialog

## Status
Akzeptiert

## Kontext
Nach Türchen 24 muss ein festliches Finale erscheinen, das manuell geschlossen wird und
jederzeit erneut aufrufbar ist. Zur Wahl standen: ein weiteres `<dialog>`-Element oder ein
eigenes Vollbild-Overlay.

## Entscheidung
Eigenes Overlay (`div.finale`, `role="dialog"`, `aria-modal="true"`), das per `hidden`
ein- und ausgeblendet und nur einmal erzeugt wird. Der Aufruf erfolgt automatisch nach
Türchen 24 sowie über den Header-Button „Finale nochmal ansehen".

## Konsequenzen
- Positiv: Das Overlay bleibt im DOM, die fallenden Kugeln laufen beim erneuten Öffnen
  ohne Neuaufbau weiter — kein Flackern, keine Neuerzeugung von 26 Elementen.
- Positiv: `<dialog>` bringt eine eigene Fokus-Falle und ein `::backdrop`; beides hätte
  hier mit der bestehenden Aufgaben-Dialog-Logik kollidiert.
- Negativ: Fokus-Falle und `Esc`-Verhalten müssen selbst gedacht werden. Bewusst
  weggelassen: `Esc` schließt das Finale nicht, damit es nicht versehentlich verschwindet —
  der sichtbare Button ist der einzige Ausgang.
- Negativ: `aria-modal` allein erzwingt keine Fokus-Falle; der Fokus wird beim Öffnen auf
  den Schließen-Button gesetzt.
