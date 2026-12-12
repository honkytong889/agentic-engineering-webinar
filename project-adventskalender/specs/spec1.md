# Spec 1 — Adventskalender-Quiz (Grill-Runde 1)

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** [`projektbeschreibung/adventskalender-plan.md`](../../projektbeschreibung/adventskalender-plan.md)

## Ausgangslage

Der von `/plan` erzeugte Adventskalender-Plan liegt vor. Runde 1 klärt die grundlegenden
Rahmenentscheidungen (Stack, Umfang, Grid, Belohnung, Design, Mini-Game-Typen), bevor in Runde 2
die Detailfragen (Finale, Datums-Toggle, Persistenz, Reset, Inhalte) gestellt werden.

## Design-Tree dieser Runde

### ❓ Q1 — Stack

**Frage:** HTML/CSS/JS (klassisch, ohne ES-Module) + `json-server`, Vite + TypeScript, Angular oder Django?

**Empfehlung:** HTML/CSS/JS, Aufgaben als statische `questions.json` per `fetch`, kein `json-server`
für Epic 1/2 — erst bei Epic 3 (Accounts).

**Antwort:** Ja, übernommen.

### ❓ Q2 — Umfang

**Frage:** Nur Epic 1 + Epic 2, oder auch Epic 3 (Accounts/Profile über `json-server`)?

**Empfehlung:** Nur Epic 1 + 2; Epic 3 später ggf. via `/plan-custom-epic`.

**Antwort:** Ja, übernommen.

### ❓ Q3 — Grid-Reihenfolge

**Frage:** Türchen geordnet 1–24 oder zufällig gemischt? Falls gemischt: fix pro Spiel oder bei jedem Reload neu?

**Empfehlung:** Zufällig gemischt, einmal fix pro Spiel (Permutation in `localStorage`, bei Reset neu
gezogen); aktuell spielbares Türchen deutlich hervorgehoben (Glow + „Jetzt öffnen"-Badge).

**Antwort:** Ja, übernommen.

### ❓ Q4 — Belohnung pro Türchen

**Frage:** Nur Text/Emoji aus den Daten, oder zusätzlich visueller Effekt? Wie und wie lange angezeigt?

**Empfehlung:** `reward`-Text/Emoji aus den Daten + kurzer CSS-Effekt (Türchen klappt auf, Funkel-Splash);
Anzeige im Aufgaben-Dialog, bleibt bis Klick auf „Weiter" stehen (kein Auto-Dismiss); individuell pro Türchen.

**Antwort:** Ja, übernommen.

### ❓ Q5 — Design-Richtung

**Frage:** Welche optische Stimmung? Illustrationen/Bilder oder rein CSS?

**Empfehlung:** Rein CSS, keine Bild-Assets: dunkle Nacht-Szene (Tiefblau/Tannengrün), warmes Gold als
Akzent, dezenter Schneefall, große Serif-Ziffern, weiche Schatten/Glow; `prefers-reduced-motion` schaltet
Schnee/Effekte ab.

**Antwort:** Ja, übernommen.

### ❓ Q6 — `speedclick`-Variante

**Frage:** Elemente in richtiger Reihenfolge anklicken oder schnell hintereinander im Zeitlimit? Wie streng?

**Empfehlung:** Reihenfolge-Klicken (z. B. Sterne 1→5 aufsteigend), großzügige 20 s, per Tastatur bedienbar;
2 Türchen nutzen diesen Typ.

**Antwort:** Ja, übernommen.

### ❓ Q7 — `shooter` (Stretch)

**Frage:** Moorhuhn-Stil bauen oder weglassen?

**Empfehlung:** Weglassen (höchster Aufwand, schlechteste Barrierefreiheit, im Plan nur optional).

**Antwort:** Ja, übernommen.

## Beschlüsse

1. **Stack:** Klassisches HTML/CSS/JS ohne ES-Module (`<script src>`), keine Build-Toolchain.
   Aufgabeninhalte als statische `questions.json`, per `fetch` geladen. `json-server` wird für Epic 1/2
   **nicht** benötigt.
2. **Umfang:** Epic 1 und Epic 2. Epic 3 (Accounts/Profile) wird **nicht** umgesetzt.
3. **Grid:** 24 Türchen in zufälliger, unregelmäßiger Anordnung; Permutation wird einmal pro Spiel
   erzeugt und persistiert (Reset → neue Permutation). Das aktuelle Türchen ist klar hervorgehoben.
4. **Belohnung:** Individueller `reward` (Text/Emoji) je Türchen, angezeigt im Aufgaben-Dialog mit kurzem
   CSS-Effekt, manuell zu schließen („Weiter").
5. **Design:** Rein CSS, dunkle festliche Nacht-Szene mit Gold-Akzenten, Schneefall; respektiert
   `prefers-reduced-motion`.
6. **Aufgaben-Typen:** `mc`, `text`, `speedclick` (Reihenfolge-Klicken, 20 s, tastaturbedienbar).
   `shooter` entfällt.

## Frontier / Nächste Runde

- **Finale (Türchen 24):** konkrete Bestandteile, Dauer, Wiederholbarkeit, Verhalten bei `prefers-reduced-motion`.
- **Datums-Toggle:** Wo konfiguriert, Default, Umschaltbarkeit in der Demo, Zeitzone.
- **Persistenz:** Storage-Key, Schema, Versionierung/Migration, Verhalten bei defekten Daten.
- **Reset:** Platzierung, Bestätigungsdialog, was genau zurückgesetzt wird.
- **Grid-Layout:** konkrete Umsetzung des unregelmäßigen Grids (CSS-Grid-Spans, feste vs. generierte
  Anordnung), Verhalten auf Mobile.
- **Inhalte:** Wer liefert die 24 Fragen (Agent als Platzhalter vs. Nutzer), Sprache, Anzahl `text`-Fragen,
  Normalisierung der Antworten.
- **Türchen 24:** Frage + Finale oder Finale direkt?
- **Verifikation:** Wie wird am Ende geprüft (manuell im Browser, Playwright, Checkliste)?

## Änderungsprotokoll

| Spec | Inhalt | Status |
| ---- | ------ | ------ |
| 1 | Grill-Runde 1: Stack, Umfang, Grid, Belohnung, Design, Aufgaben-Typen | Antworten eingearbeitet |
