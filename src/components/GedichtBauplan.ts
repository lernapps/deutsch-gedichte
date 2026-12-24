// GedichtBauplan (E16): das leere Raster als Bauplan. Reine Schreibhilfe: Sie zählt Wörter je Vers, gibt keine Note
// und speichert nichts. Reim und Bild prüft das Kind mit der Checkliste.

export const zaehle = (text: string): number => text.split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;

export type Stand = "leer" | "passt" | "kurz" | "lang";

/** Parallelgedicht: ein Vers passt ungefähr, wenn er höchstens drei Wörter vom Vorbild abweicht. */
export function grob(vers: string, vorbild: string): Stand {
  const ist = zaehle(vers);
  if (ist === 0) return "leer";
  const soll = zaehle(vorbild);
  return ist > soll + 3 ? "lang" : ist < soll - 3 ? "kurz" : "passt";
}
