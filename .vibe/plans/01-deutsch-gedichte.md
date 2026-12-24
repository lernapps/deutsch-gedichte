---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 7 }
---

# Plan: deutsch-gedichte, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Kinder bestimmen Verse, Strophen, Reime und sprachliche Bilder an Gedichten und schreiben selbst ein Gedicht nach Muster.

## Key decisions

- Archetyp Explainer, Format 2, `subject: deutsch`: Auftrag des Orchestrators und Issue lernapps/apps#1491; Erklärseiten mit Übungen.
- Antworten im Interview: aus dem Issue und den gemeinsamen Regeln des Epics; fachlich und didaktisch antwortet der Orchestrator.
- `scope` ja: Die Kapitel enden mit offenen Aufgaben, der Tutor braucht den Rahmen.

## Notes

- Prüfung in Commit: Fable über die fertige App, danach Kind und Fach über die geänderten Seiten; Funde und offene Punkte mit Grund stehen im Vorschau-PR #1.
- Gesamtprüfung in Code (Kind Klasse 5-6, Fach Deutsch): behoben u. a. zwei unreine Reime, zu enge Markierstellen, falsche Rückmeldung bei Lückenversen, erratbare Ablenker, Zählanzeige im Elfchen-Raster, fehlende Worterklärungen. Offen: Plattform-Texte (Z. statt Vers, Wiederholungs-Link, wiederholte Einleitung).
- Bausteine: K1 `vers-strophe-reim`, K2 `reimformen`, K3 `vergleich-und-metapher`, K4 `personifikation` (Strang `texte-medien`), K5 `gedicht-schreiben` (Strang `schreiben`).
- Konzepte: K-01 Schreibfahrplan (Kopie aus deutsch-maerchen-fabeln-sagen, Zusatzzeile aus deutsch-vortragen-und-szenen-spielen), K-16 aus der Plattform. Eigen: `GedichtRaster`, `Reimbaukasten.ts`.
- Didaktik: Gedicht als Raster; Reimbuchstaben; Etiketten für Bilder; leeres Raster als Bauplan.
- Geprüft an de.wikisource (Rohtext): Eichendorff „Mondnacht“ (Werke 1864), Ringelnatz „Die Ameisen“ (103 Gedichte, 1933), Heine „Du bist wie eine Blume“ (1827), Morgenstern „Die drei Spatzen“ (Klein Irmchen, 1921), Claudius „Abendlied“ (1782). Noch ungeprüft: Mörike „Er ist's“ (Abruf gedrosselt).
- Antwort Orchestrator (Recherche, 2026-12-24): „als“ zählt nur bei bildhaftem Vergleich („schneller als der Wind“ ja, „schneller als Tom“ nein, Steigerung) → Grenzfall mit Erklärung. Generator nur mit reinen Reimen; unreine heißen „fast ein Reim“, Himmel/Blütenschimmer wird so genannt.
- Seiten: K1 das-brauchst-du (recap epik-lyrik-dramatik), verse-strophen, reime (vers-strophe-reim); K2 reimformen, strophen-bauen (reimformen); K3 vergleich-metapher, bilder-wirken (vergleich-und-metapher); K4 personifikation-finden, personifikation-wirkt (personifikation); K5 elfchen, parallelgedicht (gedicht-schreiben). Fiktion und Wirklichkeit / Epik, Lyrik, Dramatik werden nicht geübt (recap).
- Wege: K1 zählen am Raster, Klangprobe ab dem betonten Vokal (Fehler: gleiche Schrift = Reim); K2 Buchstaben setzen, Muster ablesen (Fehler: nur Nachbarverse prüfen); K3 Vergleichswort suchen, Gemeinsamkeit nennen (Fehler: jedes „wie“, bloße Steigerung); K4 Wer tut was, kann das nur ein Mensch? (Fehler: Vergleich mit Menschen ≠ Personifikation); K5 Bauplan, Wörter zählen, Checkliste.
- Scope: drin Vers, Strophe, Reim, Paar-/Kreuz-/umarmender Reim, Vergleich, Metapher, Personifikation, Elfchen, Parallelgedicht; draußen Metrum, Symbol, rhetorische Figuren (E31), lyrisches Ich, Ballade (E22), Vortragen (E09). Sprache: Deutsch.
- Offen: Unreine Reime (Mondnacht: Himmel/Blütenschimmer) nie als Lösung „reiner Reim“ werten.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Die Textauswahl ist gut. Weiter mit dem Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn. → Issue #1491, Leitidee.
- Learners: subject, school year, prior knowledge. → Issue #1491: Deutsch, Richtstufe 5-6, baut auf E14.
- Model and focus: → Orchestrator-Auftrag: Explainer der Welle 1 als Vorbild; Schwerpunkt Übungen.
- Hurdles: → Issue #1491 (Falsche Antwort je Kapitel), Nachtrag 5.
- Content: → Issue: gemeinfreie oder eigene Gedichte, Aufgaben generiert.
- Amount: → alle 5 Kapitel des Issues.
- Languages: → nur Deutsch (Regeln §2).
- Terms: → Fachausdrücke der KMK-Bildungsstandards, „du“.
- Finding the app: (guess) „Gedichte Reimformen Vergleich Metapher Personifikation Elfchen üben“.
- Look and feel: fixed by the archetype.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan E16, auch zur Abweichung beim Parallelgedicht.

### Content method

- Kapitel/Seiten: K1 `das-brauchst-du` (recap epik-lyrik-dramatik), `verse-strophen`, `reime`; K2 `reimformen`, `strophen-bauen`; K3 `vergleich-metapher`, `bilder-wirken`; K4 `personifikation-finden`, `personifikation-wirkt`; K5 `elfchen`, `parallelgedicht`.
- Muster je Seite: feste Frage zur Probe (Pflicht), 2–3 Komponentenblöcke mit steigender `stufe` 1–3, K-16 zum Lesen/Markieren, am Kapitelende offene Aufgabe mit Checkliste und Musterlösung.
- Komponenten (kein Block kann ein Gedicht als Raster zeigen oder Stellen im Vers prüfen): `GedichtRaster` (zaehlen, teilen, reim, form, bild), `GedichtWahl` (fehlender Vers, fast ein Reim, Vertauschen, Bildart, Gemeinsamkeit, Umbau, Wirkung, Elfchen-Prüfung), `GedichtBauplan` (nur Schreibhilfe, keine Antwort, zählt Wörter; speichert nichts).
- Modul `Reimbaukasten.ts`; Daten `src/data/reimgruppen.yaml`, `bilder.yaml`, `elfchen.yaml`, `meldungen.yaml`.
- `Gedichtluecken` (E09, ac77e2a) nicht kopiert: Es fragt den Wortlaut eines festen Gedichts ab (Auswendiglernen, handgepflegte Ablenker). `GedichtWahl` sucht den Vers, der die Reimform vollendet, aus generierten Strophen.
- Parallelgedicht: je Vers nur leer, Versanzahl, grobe Wortzahl gegen das Vorbild, ohne Note (Orchestrator: ja). `GedichtBauplan` speichert nichts, auch nicht im Browser.
- Kopien: Schreibfahrplan(+Anzeige), TextReader, MarkingExercise aus deutsch-maerchen-fabeln-sagen.
- Grenzen: Die App beurteilt kein eigenes Gedicht; Reim und Bild im eigenen Text prüft das Kind mit der Checkliste.
- Optionsstellen: Komponenten mischen per Seed, feste Fragen wechseln die Stelle; Tests prüfen die Verteilung.
- Neue Seite/Kapitel: YAML-Seite nach Muster, Wörter in `src/data/`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Reimbaukasten.ts, GedichtRaster (zaehlen), Seite verse-strophen mit Lesegedicht und offener Probe: das Muster
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja zum Muster E16, mit drei Korrekturen. Danach weiter mit den übrigen Seiten.
- [x] Seiten das-brauchst-du und reime mit GedichtRaster (reim, teilen) und VersWahl (fast ein Reim)
- [x] Seiten reimformen und strophen-bauen (GedichtRaster form, VersWahl luecke und tausch)
- [x] Seiten vergleich-metapher, bilder-wirken, personifikation-finden, personifikation-wirkt (BildProbe, GedichtRaster bild, MarkingExercise)
- [x] Seiten elfchen und parallelgedicht (ElfchenPruefen, GedichtBauplan, Schreibfahrplan)
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
