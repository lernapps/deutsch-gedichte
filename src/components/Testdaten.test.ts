import { expect, test } from "vite-plus/test";
import { reimwort } from "./Reimbaukasten.ts";
import { lies } from "./Testdaten.ts";

test("kein Reimwort kommt in zwei Gruppen oder doppelt vor", () => {
  const gruppen = lies<{ verse: string[] }>("reimgruppen");
  const woerter = gruppen.flatMap((g) => g.verse.map((v) => reimwort(v).toLowerCase()));
  expect(new Set(woerter).size).toBe(woerter.length);
  for (const g of gruppen) expect(g.verse.length).toBeGreaterThanOrEqual(3);
});

test("Meldungen: jede id steht nur einmal", () => {
  const ids = lies<{ id: string }>("meldungen").map((m) => m.id);
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
});
