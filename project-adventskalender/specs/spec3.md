# Spec 3 — Adventskalender-Quiz (konsolidierte, umsetzungsreife Fassung)

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen — umsetzungsbereit
- **Quelle:** [`spec1.md`](./spec1.md), [`spec2.md`](./spec2.md), [`projektbeschreibung/adventskalender-plan.md`](../../projektbeschreibung/adventskalender-plan.md)

## Ausgangslage

Die Grill-Runden 1 und 2 haben alle offenen Fragen des Plans entschieden. Diese Spec fasst die
Beschlüsse zu einer einzigen, umsetzbaren Arbeitsgrundlage zusammen. Sie ist die Basis für
`/implement-spec`.

---

## 1. Zielbild

Ein digitaler Adventskalender mit 24 Türchen im Browser. Jedes Türchen enthält eine weihnachtliche
Aufgabe; erst nach korrekter Lösung wird das nächste Türchen spielbar. Türchen 24 schließt mit einem
festlichen Finale ab. Fortschritt überlebt Reloads.

## 2. Stack & Projektstruktur

Klassisches **HTML/CSS/JS ohne ES-Module** (kein `import`/`export`, kein `type="module"`), Skripte per
`<script src>` eingebunden. Keine Build-Toolchain, kein Backend, kein `json-server`.

```
project-adventskalender/
├── index.html
├── css/
│   ├── base.css          # Reset, Tokens (Farben, Spacing, Typografie)
│   ├── calendar.css      # Grid, Türchen, Zustände
│   ├── dialog.css        # Aufgaben-Dialog, Belohnung
│   └── finale.css        # Finale-Overlay
├── js/
│   ├── config.js         # DATE_LOCK_ENABLED, Konstanten, Grid-Spans
│   ├── storage.js        # Laden/Speichern/Reset des States
│   ├── questions.js      # Laden + Normalisierung der Aufgaben
│   ├── calendar.js       # Grid-Rendering, Zustände, Freischaltung
│   ├── games.js          # mc / text / speedclick
│   ├── finale.js         # Finale-Overlay
│   └── app.js            # Bootstrap, Event-Verdrahtung
├── data/
│   └── questions.json    # 24 Aufgaben
├── specs/                # Grill-Protokolle
├── docs/adr/             # Architektur-Entscheidungen
└── CHANGELOG.md
```

Sichtbare Texte **Deutsch**, Code & Bezeichner **Englisch**.

## 3. Datenmodell

### 3.1 Aufgaben (`data/questions.json`)

```json
{
  "day": 1,
  "type": "mc",
  "question": "Welche Pflanze küsst man sich traditionell unter ihr?",
  "options": ["Tanne", "Mistelzweig", "Stechpalme", "Efeu"],
  "correctIndex": 1,
  "reward": "🎁 Türchen 1 geschafft!"
}
```

```json
{
  "day": 5,
  "type": "text",
  "question": "Wie heißt das bekannteste Weihnachtslied aus dem Jahr 1818?",
  "answers": ["stille nacht", "stille nacht heilige nacht"],
  "reward": "🎶 Wunderschön!"
}
```

```json
{
  "day": 12,
  "type": "speedclick",
  "question": "Klicke die Sterne in aufsteigender Reihenfolge an!",
  "sequence": ["1", "2", "3", "4", "5"],
  "timeLimitMs": 20000,
  "reward": "⭐ Sternenklar!"
}
```

Verteilung: **16× `mc`, 6× `text`, 2× `speedclick`**. Alle Inhalte weihnachtlich, deutsch, korrekt.
Türchen 24 ist eine besondere `mc`-Aufgabe.

### 3.2 Spielzustand (`localStorage`)

Key: **`adventskalender.state.v1`**

```json
{
  "version": 1,
  "solvedDays": [1, 2, 3],
  "layout": [7, 3, 19, 1, 24, 12, 5, 8, 2, 16, 21, 9, 14, 4, 22, 11, 6, 18, 10, 23, 13, 20, 15, 17],
  "startedAt": "2026-12-12T13:00:00.000Z"
}
```

- `layout` ist die Permutation der Türchen-Nummern über die 24 Grid-Positionen (einmal pro Spiel erzeugt).
- Laden: `try/catch` + Schema-Validierung (Version, Array-Längen, Wertebereich 1–24, Duplikatfreiheit).
  Bei Fehler: stiller Fallback auf Anfangszustand + `console.warn`. Keine Migration.

## 4. Freischalt-Logik

Zentrale Funktion `isDayPlayable(day, state, today)`:

- **`DATE_LOCK_ENABLED === false`** (Default): Türchen *N* ist spielbar, wenn *N* gelöst ist (zum
  erneuten Ansehen) oder wenn *N-1* gelöst ist (bzw. *N = 1*).
- **`DATE_LOCK_ENABLED === true`**: zusätzlich muss `day <= today` gelten (lokale Gerätezeit, Tag im
  Dezember). Verpasste Tage sind der Reihe nach nachholbar — die Vorgänger-Bedingung bleibt bestehen.
  Zukünftige Türchen bleiben verriegelt.

Zustände je Türchen: `locked` (nicht anklickbar, `aria-disabled`), `available` (spielbar, hervorgehoben),
`solved` (dauerhaft gelöst, erneut ansehbar).

## 5. UI

### 5.1 Kalender-Grid

- Desktop: CSS-Grid, **6 Spalten**; Mobile (< 640 px): **3 Spalten** (über CSS-Variablen).
- Kachelgrößen: handkuratierte, feste `grid-column`/`grid-row`-Spans aus einer Konstante in `config.js`
  (24 Einträge). **Türchen 24 = 2×2** und optisch größter.
- Permutiert wird nur die **Nummern-Reihenfolge** über die Positionen, nicht die Kachelgrößen.
- Das aktuell spielbare Türchen erhält Glow + Badge „Jetzt öffnen".

### 5.2 Aufgaben-Dialog

- Modal-Dialog (`<dialog>`), Fokus-Falle, `Esc` schließt.
- Rendert je nach `type` das passende Mini-Game.
- Rückmeldung über `aria-live` („Richtig!" / „Noch nicht ganz — versuch es noch einmal.").
- Bei Erfolg: Belohnung (`reward`) + kurzer CSS-Effekt (Türchen klappt auf, Funkel-Splash), Button
  „Weiter" schließt den Dialog. Kein Auto-Dismiss.
- Bei Fehler: Türchen bleibt `available`, erneuter Versuch möglich.

### 5.3 Mini-Games

| Typ | Verhalten |
| --- | --- |
| `mc` | 4 Antwort-Buttons, genau eine richtig; Tastatur: Tab + Enter/Space |
| `text` | Eingabefeld + `<label>`; Vergleich normalisiert (trim, lowercase, Umlaut-/ß-Toleranz, mehrere akzeptierte Antworten) |
| `speedclick` | Elemente in vorgegebener Reihenfolge anklicken, 20 s Limit, sichtbarer Countdown; Tastaturbedienbar; bei Timeout → nicht gelöst, erneuter Versuch |

### 5.4 Finale

- Vollbild-Overlay: leuchtender Baum + Stern, fallende Christbaumkugeln und Schnee, „Frohe Weihnachten".
- Rein CSS, kein Audio. Läuft bis „Zurück zum Kalender".
- `prefers-reduced-motion: reduce` → statisches, vollständiges Festbild ohne fallende Elemente.
- Nach dem Lösen von Türchen 24 dauerhaft über Header-Button „Finale nochmal ansehen" erreichbar.

### 5.5 Design

Dunkle Nacht-Szene (Tiefblau/Tannengrün), warmes Gold als Akzent, dezenter CSS-Schneefall, große
Serif-Ziffern, weiche Schatten/Glow. Keine Bild-Assets. Festlich, nicht kitschig.

### 5.6 Reset

Text-Button „Fortschritt zurücksetzen" im Footer → Bestätigungsdialog → State löschen, neue
Grid-Permutation erzeugen, neu rendern.

## 6. Accessibility (WCAG 2.1 AA)

- Alle Türchen, Antworten und Buttons per Tastatur bedienbar, sichtbarer Fokus.
- Zustände nicht nur über Farbe: Icon + `aria-label` („verriegelt", „spielbar", „gelöst").
- `aria-live` für Richtig/Falsch-Rückmeldung; jedes Eingabefeld hat ein `<label>`.
- Kontrast ≥ 4.5:1 für Fließtext.
- `speedclick`: großzügiges Limit, Tastaturbedienung, sichtbarer Countdown.
- `prefers-reduced-motion` schaltet Schnee, Splash und Finale-Animationen ab.

## 7. Epic-Zuschnitt

### Epic 1 — Kalender & Quiz-Kern

- Projektstruktur, `config.js`, `storage.js`, `questions.json` (alle 24 Aufgaben).
- Unregelmäßiges 24er-Grid mit Zuständen, Türchen 24 = 2×2.
- `mc`-Aufgaben, richtig/falsch-Logik, sequenzielle Freischaltung.
- Belohnung je Türchen, Persistenz, Reset.
- **Definition of Done:** Türchen 1 lösbar, Türchen 2 wird frei, Reload behält Fortschritt, Reset wirkt.

### Epic 2 — Datums-Logik, Mini-Games & Finale

- `DATE_LOCK_ENABLED` + Nachhol-Logik.
- `text`- und `speedclick`-Aufgaben.
- Finale-Overlay inkl. `prefers-reduced-motion` und „Finale nochmal ansehen".
- Accessibility-Durchgang, Design-Politur.
- **Definition of Done:** Alle Akzeptanzkriterien aus Abschnitt 8 erfüllt.

## 8. Akzeptanzkriterien

- [ ] Beim ersten Laden ist nur Türchen 1 spielbar; alle anderen sind verriegelt und nicht anklickbar.
- [ ] Klick auf ein spielbares Türchen öffnet die Aufgabe im passenden Typ.
- [ ] Falsche Antwort: Türchen bleibt spielbar, Hinweis erscheint, nächstes bleibt verriegelt.
- [ ] Richtige Antwort: Türchen wird gelöst, Belohnung erscheint, nächstes Türchen wird spielbar.
- [ ] Lückenloser Durchlauf von 1 bis 24 möglich.
- [ ] Nach Reload ist der Fortschritt korrekt erhalten (inkl. Grid-Permutation).
- [ ] Türchen 24 löst das festliche Finale aus; Finale ist erneut aufrufbar.
- [ ] Reset setzt Zustand und Grid sauber zurück.
- [ ] `DATE_LOCK_ENABLED = false` → alles sequenziell spielbar.
- [ ] `DATE_LOCK_ENABLED = true` → nur Türchen bis heute offen, verpasste Tage nachholbar, zukünftige verriegelt.
- [ ] Alle Zustände und Rückmeldungen sind per Tastatur erreichbar und für Screenreader ansagbar.
- [ ] `prefers-reduced-motion` deaktiviert alle bewegten Effekte.

## 9. Verifikation

1. Manuelle Browser-Checkliste entlang Abschnitt 8 (Erststart, falsch, richtig, Reload, Reset,
   Durchspielen 1→24, Finale, Toggle AN mit simuliertem Datum).
2. Optionaler Playwright-Smoke-Test für den Happy Path (Türchen 1 öffnen → lösen → Türchen 2 spielbar);
   entfällt kommentarlos, wenn Playwright nicht verfügbar ist.

## 10. Nicht im Umfang

- Accounts/Profile über `json-server` (Epic 3) — ggf. später via `/plan-custom-epic`.
- `shooter`-Mini-Game.
- Audio/Sound.
- Bild-Assets, externe Fonts, Build-Toolchain.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| ---- | ------ | ------ |
| 1 | Grill-Runde 1: Stack, Umfang, Grid, Belohnung, Design, Aufgaben-Typen | Antworten eingearbeitet |
| 2 | Grill-Runde 2: Finale, Datums-Toggle, Persistenz, Reset, Grid, Inhalte, Türchen 24, Verifikation | Antworten eingearbeitet |
| 3 | Konsolidierte, umsetzungsreife Fassung | Abgeschlossen |
