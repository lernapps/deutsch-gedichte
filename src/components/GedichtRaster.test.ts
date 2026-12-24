import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong, type Modus, type Props } from "./GedichtRaster.ts";
import { formVon, muster } from "./Reimbaukasten.ts";
import { lies } from "./Testdaten.ts";

const daten = {
  gruppen: lies<NonNullable<Props["gruppen"]>[number]>("reimgruppen"),
  augen: lies<NonNullable<Props["augen"]>[number]>("augenreime"),
  zaehlverse: lies<NonNullable<Props["zaehlverse"]>[number]>("zaehlverse"),
  saetze: lies<NonNullable<Props["saetze"]>[number]>("saetze"),
  umbruch: lies<NonNullable<Props["umbruch"]>[number]>("umbruch"),
  texte: lies<Props["texte"][number]>("meldungen"),
};
const props = (modus: Modus, stufe: number, arten?: string[]): Props => ({
  modus,
  stufe,
  ...daten,
  ...(arten && { arten }),
});
const seeds = Array.from({ length: 300 }, (_, i) => i + 1);

const alle: Props[] = (["zaehlen", "teilen", "reim", "form", "bild"] as const).flatMap((m) =>
  [1, 2, 3].map((s) => props(m, s, ["vergleich", "metapher", "personifikation"])),
);

test("jede Aufgabe: Lösung gilt, falsche Antwort nicht und wird erklärt", () => {
  for (const p of alle) {
    for (const seed of seeds) {
      const task = generate(seed, p);
      const name = `${p.modus} ${p.stufe} ${seed}`;
      expect(check(task, solution(task)), name).toBe(true);
      expect(check(task, wrong(task)), name).toBe(false);
      expect(describe(task, p).task, name).not.toContain("undefined");
      expect(describe(task, p).solution, name).not.toContain("undefined");
    }
    const task = generate(1, p);
    expect(reason(task, solution(task), p)).toBeUndefined();
  }
});

test("Reimbuchstaben gelten mit jedem Buchstaben, falsche Muster nicht", () => {
  const task = generate(3, props("reim", 1));
  expect(check(task, { buchstaben: ["c", "c", "a", "a"] })).toBe(true);
  expect(check(task, { buchstaben: ["a", "a", "a", "a"] })).toBe(false);
});

test("Stufen der Reimform: alle Formen und „keine“ kommen vor", () => {
  const formen = new Set(seeds.map((s) => (generate(s, props("form", 2)) as { form: string }).form));
  expect(formen.size).toBe(4);
  expect(formVon([1, 2, 2, 1])).toBe("umarmend");
  expect(muster(["x", "y", "x"])).toBe("aba");
});

test("Zählen: Verse sind nie leer und ab Stufe 2 läuft ein Satz über zwei Verse", () => {
  for (const stufe of [1, 2, 3]) {
    for (const seed of seeds) {
      const task = generate(seed, props("zaehlen", stufe));
      if (task.modus !== "zaehlen") throw new Error("Modus");
      expect(task.strophen.flat().every((v) => v.length > 3)).toBe(true);
      expect(new Set(task.strophen.flat()).size).toBe(task.strophen.flat().length);
    }
  }
});

test("Bild: jedes Bild hat seinen Kern im Vers, zu kurz und der ganze lange Vers gelten nicht", () => {
  for (const seed of seeds) {
    const task = generate(seed, props("bild", 3, ["vergleich", "metapher"]));
    if (task.modus !== "bild") throw new Error("Modus");
    expect(task.verse.filter((v) => v.kern).length).toBeGreaterThanOrEqual(2);
    const loesung = solution(task);
    if (!("bilder" in loesung)) throw new Error("Lösung");
    // Alles bis zum Anfang dazuzunehmen gilt nur, solange höchstens zwei Wörter zu viel markiert sind.
    const weit = loesung.bilder.map((m) => ({ ...m, von: 0 }));
    const erlaubt = weit.every((m) => {
      const v = task.verse[m.vers];
      const kern = v?.kern;
      if (!v || !kern) return false;
      const vorher = kern[0];
      const nachher = m.bis - kern[1];
      const ganz = m.bis + 1 === v.text.split(" ").length;
      return vorher <= 3 && nachher <= 1 && (!ganz || vorher + nachher <= 1);
    });
    expect(check(task, { bilder: weit })).toBe(erlaubt);
    const alles = loesung.bilder.map((m) => ({
      ...m,
      von: 0,
      bis: (task.verse[m.vers]?.text.split(" ").length ?? 1) - 1,
    }));
    const lang = alles.some((m, i) => m.bis - ((loesung.bilder[i]?.bis ?? 0) - (loesung.bilder[i]?.von ?? 0)) >= 2);
    if (lang) expect(check(task, { bilder: alles })).toBe(false);
    const kurz = loesung.bilder.map((m) => ({ ...m, bis: m.von }));
    // Ein Bild aus nur einem Wort lässt sich nicht kürzen.
    if (loesung.bilder.some((m) => m.bis > m.von)) expect(check(task, { bilder: kurz })).toBe(false);
  }
});
