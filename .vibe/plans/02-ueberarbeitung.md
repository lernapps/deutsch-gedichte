---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Kinder wissen auf jeder Seite, wozu sie Vers, Reim und sprachliche Bilder lernen, begründen ihre Antworten und wenden sie in einer echten Lage mit Adressat an.

## Key decisions

- Branch `ueberarbeitung` statt `increment/…`: Auftrag des Orchestrators.
- Umbau nach Nachtrag 7 (Teile A und B); Generatoren, Lesegedichte, Daten und Quellen bleiben.
- Auf den Personifikationsseiten ein Satz: Die Personifikation ist eine besondere Art der Metapher (Orchestrator).
- `scope` bleibt auf jeder Seite, unverändert gültig.
- Kein neues Muster (keine neue Komponente oder Übungsart): keine eigene Musterseite; die Prüfung läuft über alle geänderten Seiten.
- `bw-probe` durch `bw-hof` ersetzt; neue offene Aufgaben haben neue Ids.
- Checkpoints beantwortet der Orchestrator; nach dem Ja zum Plan kein weiterer Zwischenstopp.

## Notes

- Karte am 2026-12-26 gelesen: Bausteine unverändert (`vers-strophe-reim`, `reimformen`, `vergleich-und-metapher`, `personifikation`, `gedicht-schreiben`), Reihenfolge passt.
- Keine neuen Fakten: Fachbegriffe wie bisher, neue Texte (Lagen, Nachrichten, Verse) ausgedacht. Keine neuen Quellen.
- Vorbild: Kapitel „Wandel“ (deutsch-sprache-und-wirkung). Nachtrag 7 aus `regeln.md` im Branch `konzepte/deutsch` (Issue 488 ist hier gesperrt).
- Befund: alle 10 Erklärseiten beginnen ohne Anschluss/Lage; Definition, Tabelle und „Typischer Fehler“ doppeln sich; 9 offene Aufgaben ohne Adressat und Material; `reime` und `bilder-wirken` nennen Lösungen in Hinweisen.
- Kategorien: Metapher und Personifikation überschneiden sich. Die Seite legt die Ordnung fest: Tut ein Ding, was nur Menschen tun, heißt das Bild Personifikation.
- Umfang: unverändert (draußen Metrum, Symbol, lyrisches Ich, Vortragen). Sprache: Deutsch.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: Auftrag und Nachtrag 7 beantworten das Interview) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Die Festlegung „tut ein Ding, was nur Menschen tun → Personifikation“ ist richtig. Sag auf der Seite auch in einem Satz, dass die Personifikation eine besondere Art der Metapher ist. Mit dem Bauen wartest du auf mein „Weiter“.

### Answers

- Auftrag (Orchestrator): Überarbeitung nach Nachtrag 7; Fakten, Texte und Quellen bleiben.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Uebungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter: Bau nach dem freigegebenen Plan bis „Fertig“ ohne Zwischenstopp.

### Content method

Je Seite: erster Absatz (Anschluss und Wozu an einer Lage) · Einstieg mit Fund und Pflichtfrage · eine Erklärung als Fließtext mit höchstens einem Merksatz; Definitionskarten nur für neue Fachwörter; Tabellen und „Typischer Fehler“-Kästen entfallen · Üben mit den vorhandenen Generatoren plus Begründen · offene Aufgabe mit Lage, Material, Inhalts-Checkliste (3–4 Punkte), Musterlösung.

- verse-strophen: Fund „ein Satz, zwei Zeilen“. Offen: Ben behauptet zu einem abgedruckten Gedicht „3 Verse, weil 3 Sätze“ – ihm antworten.
- reime: Fund „welches Paar klingt wirklich gleich?“. Offen: Lias Geburtstagsgedicht für Opa prüfen (reiner Reim, fast ein Reim, nur gleiche Schrift), Ersatzvers vorschlagen.
- reimformen: Fund „dieselben vier Verse, andere Reihenfolge“. Offen: eine Mitschülerin nennt eine Strophe nach den ersten zwei Versen – berichtigen und begründen.
- strophen-bauen: Offen: Toms Strophe für die Gedichtwand soll umarmend reimen – sagen, was zu tauschen und welcher Vers zu ersetzen ist.
- vergleich-metapher: Offen: Nachricht über ein Schulfest mit vier Sätzen (Vergleich, Metapher, bloße Steigerung, Fragewort „wie“) – welche malen ein Bild und woran sieht man es?
- bilder-wirken: Offen (ersetzt beide alten): Für eine Mail an Oma über die neue Schule zwischen zwei Bildern wählen, das zur Stimmung passt, und begründen.
- personifikation-finden: ohne offene Aufgabe wie bisher.
- personifikation-wirkt (ersetzt beide alten): Gruselgeschichte für die Lesenacht, ein Satz passt nicht zur Stimmung – finden, begründen, neu schreiben.
- elfchen: Elfchen für eine Oma mit Gips zu ihrem beschriebenen Fensterblick.
- parallelgedicht: Aus der Notiz einer Mitschülerin über eine Radtour ein Parallelgedicht zu „Die Ameisen“ machen.
- das-brauchst-du: nur der erste Satz neu.
- Komponenten: unverändert, keine neue Art von Übung.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: keine neuere Version: update aenderte nichts) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Verse und Strophen (dazu erster Satz in das-brauchst-du) und Reime finden umbauen; ich selbst
- [x] Reimformen und Strophen bauen umbauen; ich selbst
- [x] Vergleich oder Metapher und Was ein Bild zeigt umbauen; ich selbst
- [x] Beide Personifikationsseiten umbauen; ich selbst
- [x] Elfchen und Parallelgedicht umbauen; ich selbst
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Bau nach dem freigegebenen Plan bis „Fertig“ ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator: Gemergt (PR #3). Creator: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: entry unchanged) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: Leg noch Checkpoint und Rückschau als kleinen PR an, dann bist du fertig. Danke.
- [x] (skipped: Plan kommt mit dem Abschluss-PR auf main) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit: veröffentlicht (PR #3 gemergt, Seite live geprüft). Checkpoints Recherche, Plan und Veröffentlichen bestätigt.

### Creator turns after the plan

0 vom Creator; vom Orchestrator: „Weiter“, „Gemergt“ und, nach einer Limit-Pause, „Weiter“.

### Where I had to guess

- Markieren eines Bildes: Jede Stelle, die das Bild ganz enthält, gilt (vorher abgelehnt bei mehr als wenigen Wörtern drumherum).
- `personifikation-finden` hat jetzt doch eine offene Aufgabe (Fund der Fable-Prüfung; im Plan war keine vorgesehen).
- Offen gelassen: Seiten üben teils gleich (Hinweis `explainer-page-variety`), zwei Seiten haben fünf Textblöcke in Folge; mehrere geschlossene Aufgaben sind ohne die Seite lösbar (Zählen, einfache Reime).
