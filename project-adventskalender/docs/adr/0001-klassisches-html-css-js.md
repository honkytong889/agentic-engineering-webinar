# 0001 - Klassisches HTML/CSS/JS ohne ES-Module

## Status
Akzeptiert

## Kontext
Die Spec legt HTML/CSS/JS ohne Build-Toolchain fest. Damit standen zwei Wege offen:
ES-Module (`type="module"`, `import`/`export`) oder klassische `<script src>`-Einbindung
mit globalen Funktionen. ES-Module hätten sauberere Kapselung gebracht, erfordern aber
zwingend einen HTTP-Server (kein `file://`) und mehr Vorwissen bei Einsteigern.

## Entscheidung
Klassische Skript-Einbindung in fester Reihenfolge (`config` → `storage` → `questions` →
`games` → `calendar` → `app`). Jede Datei kapselt ihren Zustand in einer IIFE oder in
Funktionen; nur bewusst geteilte Helfer liegen global.

## Konsequenzen
- Positiv: maximal einsteigerfreundlich, keine Toolchain, gut lesbar.
- Positiv: Reihenfolge der Skripte macht Abhängigkeiten explizit sichtbar.
- Negativ: `fetch` auf `data/questions.json` funktioniert nicht per `file://` — es braucht
  einen lokalen Server. Die App zeigt dafür einen klaren Hinweis (Error-Banner).
- Negativ: kein Baum-Shaking/Linting über Modulgrenzen; Namenskollisionen sind per Konvention
  zu vermeiden.
