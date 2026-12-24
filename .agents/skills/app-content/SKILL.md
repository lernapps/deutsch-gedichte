---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Lernlandkarte Deutsch von lernapps.net (`subject: deutsch`, Einheiten-App über zwei Stränge), Bauauftrag
lernapps/apps#1491. Kein eigener Lehrplan: Die Karte gibt Bausteine und Reihenfolge. Titel und Texte nennen keine
Klassenstufe.

## Competencies

- Kapitel `verse` (Vers, Strophe, Reim): „Ich kann in einem Gedicht Verse, Strophen und Reime bestimmen.“
  Seiten `das-brauchst-du` (recap epik-lyrik-dramatik), `verse-strophen`, `reime`.
- Kapitel `reimformen`: „Ich kann Paarreim, Kreuzreim und umarmenden Reim unterscheiden.“ Seiten `reimformen`,
  `strophen-bauen`.
- Kapitel `bilder` (vergleich-und-metapher): „Ich kann Vergleich und Metapher in einem Text erkennen und ihre Wirkung
  beschreiben.“ Seiten `vergleich-metapher`, `bilder-wirken`.
- Kapitel `personifikation`: „Ich kann Personifikationen erkennen und erklären, was sie bewirken.“ Seiten
  `personifikation-finden`, `personifikation-wirkt`.
- Kapitel `schreiben` (gedicht-schreiben): „Ich kann nach einem Muster ein eigenes Gedicht schreiben.“ Seiten
  `elfchen`, `parallelgedicht`.

## Content structure

Je Seite: Ziel in Kinderworten und eine feste Frage zur Probe (`einstieg`), die Regel mit Beispiel und typischem Fehler
(`regel`), ein Lesegedicht (`beispiel`, K-16), generierte Übungen in drei Stufen (`uebung`). Am Ende jedes Kapitels eine
offene Aufgabe mit Checkliste und Musterlösung. `scope` auf jeder Seite.

## Terminology

Vers, Strophe, Reim, Reimwort, Paarreim, Kreuzreim, umarmender Reim, Vergleich, Metapher, Personifikation (sprachliches
Bild), Elfchen, Parallelgedicht. Anrede „du“. Ein Reim ist **rein**: ab dem betonten Vokal gleich; sonst „fast ein
Reim“. Ein Vergleich im Sinn der App ist bildhaft (anderer Bereich: „wie“, „als ob“, „als“ mit Konjunktiv,
„schneller als der Wind“); „schneller als Tom“ ist nur eine Steigerung. Nicht verwenden: Metrum, Symbol, lyrisches Ich.

## Exercise patterns

- `GedichtRaster` (`modus` zaehlen | teilen | reim | form | bild, `stufe` 1–3): Gedicht als Raster; Beispiel
  `verse/verse-strophen.yaml#vs-zaehlen-2`.
- `GedichtWahl` (`modus` fastreim | luecke | tausch | art | gemeint | gemeinsam | wirkung | umbau | persoWirkung | persoBau |
  elfchen): eine Aufgabe, mehrere Angebote; Beispiel `reimformen/strophen-bauen.yaml#sb-tausch-1`.
- `GedichtBauplan` (`modus` elfchen | parallel): Schreibhilfe ohne Antwort, speichert nichts; braucht `nojs`.
- `Schreibfahrplan` (K-01, kopiert; Daten `schreibformen.yaml`) und `SchreibfahrplanAnzeige`; `TextReader` und
  `MarkingExercise` (K-16).
- Daten: `src/data/reimgruppen.yaml` (rein reimende Verse, `fast` = nur fast), `zaehlverse`, `augenreime`, `umbruch`
  (Sätze über das Versende, für teilen), `saetze`,
  `bilder`, `personifikationen`, `elfchen`, `schreibformen`, `meldungen` (alle Texte der Komponenten).
- Angebote einer Aufgabe sind gleich gebaut: Die richtige Antwort darf nicht an Länge oder Satzanfang erkennbar sein.
- Jeder Block einer Übungskomponente hat `examples`; `seed: 1` hängt an der Aufgabe Nr. 1 (bei Datenänderung neu
  bestimmen). Feste Fragen: richtige Antwort nicht an fester Stelle.

- `bilder.yaml`: je Bild auch `sache` und drei `sacheFalsch` (Aufgabe „gemeint“). Nicht immer die längste richtige Antwort.
- `personifikationen.yaml`: `stufe` 2, wenn ein Wort wie „höflich“ oder „wütend“ das Gefühl entscheidet.

- Feste Fragen wechseln die Art: `ordering` (Verse ordnen: `reime`, `strophen-bauen`), `matching` (Metapher und
  Bedeutung: `bilder-wirken`), `multiple-choice` (Deutung mit Begründung: `personifikation-wirkt`).
- Markieren hat Grenzen: `GedichtRaster` bild bis drei Wörter davor und eines danach; K-16 `share` 0.5 bei einem
  Wort, 0.8 bei einer Wortgruppe. `kern` in `saetze` ist das kleinste Wort, das das Bild macht (ohne Artikel).

## Figures

Keine Bilder. Das Gedicht-Raster ist die Darstellung. Nie nur Farbe: Rahmen, Unterstreichung, „/“ und „//“.

## Sources

Lesegedichte gemeinfrei, Wortlaut nach de.wikisource.org geprüft, Quelle in `src/texts/<name>.md`, Rechtschreibung
behutsam angepasst: Morgenstern „Die drei Spatzen“, Ringelnatz „Die Ameisen“, Heine „Du bist wie eine Blume“,
Eichendorff „Mondnacht“, Claudius „Abendlied“ (erste Strophe). Übungsverse selbst geschrieben. Kein Ton.

## Adding a chapter or round

1. Baustein auf der Karte prüfen. 2. Seite nach „Content structure“ in `src/<kapitel>/`, in `chapter.yaml` und
`app.yaml` eintragen. 3. Wörter nur in `src/data/`. 4. 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt. 5. Tests der Komponente über viele Seeds, `npx --no -- lernapps
check`. 6. Commit.

## Rules learned from mistakes

- Beispiele mit `seed: 1` erst nach dem Bauen bestimmen, nicht schätzen.
- Sätze aus Erklärung, Probe und Regel kommen in keiner Übung vor.
- Die Übung darf nicht durch Nachschlagen, Abzählen oder Satzzeichen lösbar sein: Anzahl der Bilder wechselt,
  Sätze laufen über das Versende, Stufen haben eigene Aufgaben.
- Was die Seite erklärt, wird auch geübt.
