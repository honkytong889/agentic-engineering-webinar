# Spec 2 — Adventskalender-Quiz (Grill-Runde 2)

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec1.md`](./spec1.md)

## Ausgangslage

Runde 1 hat Stack, Umfang, Grid-Prinzip, Belohnung, Design und Aufgaben-Typen festgelegt. Runde 2 klärt
die verbleibenden Detailentscheidungen: Finale, Datums-Toggle, Persistenz, Reset, Grid-Umsetzung,
Inhalte, Türchen 24 und Verifikation.

## Design-Tree dieser Runde

### ❓ Q8 — Finale am 24.

**Frage:** Was passiert nach Lösen von Türchen 24, wie lange, wie kommt man wieder raus?

**Empfehlung:** Vollbild-Overlay (leuchtender Baum + Stern, fallende Kugeln + Schnee, „Frohe
Weihnachten"-Gruß, rein CSS, kein Audio), läuft bis „Zurück zum Kalender", kein Auto-Dismiss;
`prefers-reduced-motion` → statisches Festbild; dauerhafter Header-Button „Finale nochmal ansehen".

**Antwort:** Ja, übernommen.

### ❓ Q9 — Datums-Toggle

**Frage:** Wo lebt `DATE_LOCK_ENABLED`, Default, umschaltbar in der Demo?

**Empfehlung:** Konstante in eigener `config.js`, Default `false`, kein UI-Schalter, lokale Gerätezeit,
Nachhol-Logik wie im Plan.

**Antwort:** Ja, übernommen.

### ❓ Q10 — Persistenz-Schema

**Frage:** Ein Storage-Key oder mehrere? Verhalten bei defekten/alten Daten?

**Empfehlung:** Ein Key `adventskalender.state.v1` mit `{ version, solvedDays, layout, startedAt }`;
`try/catch` + Validierung, bei Fehler still auf Anfangszustand, `console.warn`, keine Migration.

**Antwort:** Ja, übernommen.

### ❓ Q11 — Reset-UX

**Frage:** Wo sitzt der Reset, wie abgesichert?

**Empfehlung:** Text-Button im Footer, Bestätigungsdialog, löscht Storage-Key und zieht neue Permutation.

**Antwort:** Ja, übernommen.

### ❓ Q12 — Grid-Layout

**Frage:** Wie entsteht das unregelmäßige Grid, wie verhält es sich mobil?

**Empfehlung:** CSS-Grid mit 6 Spalten, handkuratierte feste Spans je Kachel (24 Einträge, Türchen 24 =
2×2), nur die Nummern-Reihenfolge wird permutiert; mobil (< 640 px) 3 Spalten über CSS-Variablen.

**Antwort:** Ja, übernommen.

### ❓ Q13 — Inhalte der 24 Aufgaben

**Frage:** Wer schreibt sie, wie viele `text`/`speedclick`?

**Empfehlung:** Agent schreibt alle 24 als Platzhalter (weihnachtlich, deutsch); 16× `mc`, 6× `text`,
2× `speedclick`; `text` normalisiert verglichen (trim, lowercase, Umlaut-/ß-Toleranz, Mehrfachantworten).

**Antwort:** Ja, übernommen.

### ❓ Q14 — Türchen 24

**Frage:** Erst Aufgabe lösen und dann Finale, oder ist Türchen 24 das Finale selbst?

**Empfehlung:** Erst besondere `mc`-Aufgabe, nach korrekter Lösung startet das Finale automatisch.

**Antwort:** Ja, übernommen.

### ❓ Q15 — Verifikation

**Frage:** Wie prüfen wir am Ende, dass alles läuft?

**Empfehlung:** Manuelle Browser-Checkliste entlang der Akzeptanzkriterien + optionaler Playwright-Smoke-Test
für den Happy Path (entfällt kommentarlos, falls Playwright nicht verfügbar).

**Antwort:** Ja, übernommen.

## Beschlüsse

1. **Finale:** Vollbild-Overlay mit Baum, Stern, fallenden Kugeln/Schnee und Gruß; manuell schließbar;
   `prefers-reduced-motion` → statisches Festbild; dauerhaft erneut aufrufbar über Header-Button.
2. **Datums-Toggle:** `DATE_LOCK_ENABLED` als Konstante in `config.js`, Default `false`, kein UI-Schalter,
   lokale Gerätezeit, Nachhol-Logik gemäß Plan.
3. **Persistenz:** Ein Key `adventskalender.state.v1`, Schema `{ version, solvedDays, layout, startedAt }`,
   defensive Validierung mit stillem Fallback auf Anfangszustand.
4. **Reset:** Footer-Button + Bestätigungsdialog; löscht State und erzeugt neue Grid-Permutation.
5. **Grid:** 6 Spalten Desktop / 3 Spalten Mobile, feste handkuratierte Spans, Türchen 24 = 2×2,
   Permutation nur der Nummern.
6. **Inhalte:** 24 Aufgaben vom Agenten als Platzhalter; 16× `mc`, 6× `text`, 2× `speedclick`;
   normalisierter Textvergleich.
7. **Türchen 24:** Besondere `mc`-Aufgabe, danach automatisch Finale.
8. **Verifikation:** Manuelle Checkliste + optionaler Playwright-Smoke-Test.

## Frontier / Nächste Runde

**Leer.** Alle Zweige des Design-Baums sind besucht; keine offenen Entscheidungen mehr.
Die konsolidierte, umsetzungsreife Fassung liegt in [`spec3.md`](./spec3.md).

## Änderungsprotokoll

| Spec | Inhalt | Status |
| ---- | ------ | ------ |
| 1 | Grill-Runde 1: Stack, Umfang, Grid, Belohnung, Design, Aufgaben-Typen | Antworten eingearbeitet |
| 2 | Grill-Runde 2: Finale, Datums-Toggle, Persistenz, Reset, Grid, Inhalte, Türchen 24, Verifikation | Antworten eingearbeitet |
