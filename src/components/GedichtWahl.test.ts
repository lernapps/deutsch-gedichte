import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  generate,
  getauscht,
  reason,
  solution,
  wrong,
  type Modus,
  type Props,
} from "./GedichtWahl.ts";
import { formVon, reimwort } from "./Reimbaukasten.ts";
import { lies } from "./Testdaten.ts";

const daten = {
  gruppen: lies<NonNullable<Props["gruppen"]>[number]>("reimgruppen"),
  augen: lies<NonNullable<Props["augen"]>[number]>("augenreime"),
  saetze: lies<NonNullable<Props["saetze"]>[number]>("saetze"),
  bilder: lies<NonNullable<Props["bilder"]>[number]>("bilder"),
  personifikationen: lies<NonNullable<Props["personifikationen"]>[number]>("personifikationen"),
  elfchen: lies<NonNullable<Props["elfchen"]>[number]>("elfchen"),
  texte: lies<Props["texte"][number]>("meldungen"),
};
const props = (modus: Modus, stufe: number): Props => ({
  modus,
  stufe,
  arten: ["vergleich", "metapher", "personifikation"],
  ...daten,
});
const modi: Modus[] = [
  "fastreim",
  "luecke",
  "tausch",
  "art",
  "gemeint",
  "gemeinsam",
  "wirkung",
  "umbau",
  "persoWirkung",
  "persoBau",
  "elfchen",
];
const seeds = Array.from({ length: 300 }, (_, i) => i + 1);

test("jede Aufgabe: Lösung gilt, jedes falsche Angebot wird erklärt, die Angebote sind verschieden", () => {
  for (const modus of modi) {
    for (const stufe of [1, 2, 3]) {
      for (const seed of seeds) {
        const p = props(modus, stufe);
        const task = generate(seed, p);
        const name = `${modus} ${stufe} ${seed}`;
        expect(check(task, solution(task)), name).toBe(true);
        expect(check(task, wrong(task)), name).toBe(false);
        expect(new Set(task.optionen).size, name).toBe(task.optionen.length);
        expect(task.optionen.length, name).toBeGreaterThanOrEqual(3);
        task.optionen.forEach((_, i) => {
          if (!task.richtig.includes(i)) expect(reason(task, i, p), name).toBeTruthy();
        });
        expect(describe(task, p).task + task.gruende.join(""), name).not.toMatch(/undefined|\{/);
      }
    }
  }
});

test("die richtige Lösung steht nicht immer an derselben Stelle und jede Art kommt vor", () => {
  for (const modus of modi) {
    const stellen = seeds.map((s) => generate(s, props(modus, 2)).richtig[0] ?? 0);
    const haeufig = Math.max(...stellen.map((x) => stellen.filter((y) => y === x).length));
    expect(haeufig / seeds.length, modus).toBeLessThan(0.55);
    expect(new Set(stellen).size, modus).toBeGreaterThanOrEqual(3);
  }
});

test("Lücke: nur das richtige Angebot reimt sich rein auf den Partner", () => {
  const gruppeVon = (vers: string) => daten.gruppen.find((g) => g.verse.some((v) => reimwort(v) === reimwort(vers)));
  for (const stufe of [1, 2, 3]) {
    for (const seed of seeds) {
      const task = generate(seed, props("luecke", stufe));
      const offen = task.zeilen.indexOf("____");
      const passt = task.optionen.map((o) => {
        const zeilen = task.zeilen.map((z, i) => (i === offen ? o : z));
        return formVon(zeilen.map((z) => gruppeVon(z)?.id ?? z));
      });
      expect(passt.filter((f) => f !== undefined).length, `${stufe} ${seed} ${task.zeilen.join(" / ")}`).toBe(1);
    }
  }
});

test("Tauschen ändert das Muster wie angegeben", () => {
  expect(getauscht(["a", "b", "a", "b"], [1, 2])).toEqual(["a", "a", "b", "b"]);
  for (const seed of seeds) expect(generate(seed, props("tausch", 2)).richtig.length).toBeGreaterThan(0);
});

test("die richtige Gemeinsamkeit oder Wirkung ist nicht an der Länge erkennbar", () => {
  for (const modus of ["gemeinsam", "wirkung"] as const) {
    const laengste = seeds.filter((s) => {
      const task = generate(s, props(modus, 2));
      const lang = task.optionen.map((o) => o.length);
      const i = task.richtig[0] ?? 0;
      return lang.every((l, j) => j === i || l < (lang[i] ?? 0));
    });
    expect(laengste.length / seeds.length, modus).toBeLessThan(0.4);
  }
});
