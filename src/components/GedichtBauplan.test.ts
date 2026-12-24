import { expect, test } from "vite-plus/test";
import { grob, zaehle } from "./GedichtBauplan.ts";

test("zählt Wörter, Satzzeichen nicht", () => {
  expect(zaehle("  die  Gurke – tanzt ")).toBe(3);
  expect(zaehle("Gurkenwalzer!")).toBe(1);
  expect(zaehle("")).toBe(0);
});

test("grob mit dem Vorbild verglichen, ohne Note", () => {
  const vorbild = "In Hamburg lebten zwei Ameisen,";
  expect(grob("", vorbild)).toBe("leer");
  expect(grob("In Bremen wohnten drei Frösche", vorbild)).toBe("passt");
  expect(grob("Frosch", vorbild)).toBe("kurz");
  expect(grob("in Bremen wohnten einmal vor langer Zeit drei sehr kleine Frösche", vorbild)).toBe("lang");
});
